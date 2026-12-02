-- Simulador de bolsa: cuentas, cartera e historial por usuario.
-- Ejecutar una vez en Supabase → SQL Editor.
-- Las tablas solo se leen con la sesión del propio usuario (RLS);
-- todas las escrituras pasan por funciones que validan saldo y cantidades.

create table if not exists public.cuentas (
  user_id uuid primary key references auth.users on delete cascade,
  nombre text,
  capital numeric not null default 10000,
  efectivo numeric not null default 10000,
  creado timestamptz not null default now()
);

create table if not exists public.posiciones (
  user_id uuid not null references auth.users on delete cascade,
  tk text not null,
  cantidad integer not null check (cantidad > 0),
  costo numeric not null,            -- costo total en soles, comisiones incluidas
  primary key (user_id, tk)
);

create table if not exists public.operaciones (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users on delete cascade,
  fecha timestamptz not null default now(),
  tipo text not null check (tipo in ('compra', 'venta')),
  tk text not null,
  cantidad integer not null,
  precio numeric not null,           -- precio por acción en su moneda
  moneda text not null,
  tc numeric not null,               -- tipo de cambio usado (1 si es en soles)
  monto numeric not null,            -- en soles, sin comisión
  comision numeric not null,
  resultado numeric                  -- ganancia o pérdida realizada (solo ventas)
);
create index if not exists operaciones_user_fecha on public.operaciones (user_id, fecha desc);

alter table public.cuentas enable row level security;
alter table public.posiciones enable row level security;
alter table public.operaciones enable row level security;

drop policy if exists "ver mi cuenta" on public.cuentas;
create policy "ver mi cuenta" on public.cuentas for select using (auth.uid() = user_id);
drop policy if exists "ver mis posiciones" on public.posiciones;
create policy "ver mis posiciones" on public.posiciones for select using (auth.uid() = user_id);
drop policy if exists "ver mis operaciones" on public.operaciones;
create policy "ver mis operaciones" on public.operaciones for select using (auth.uid() = user_id);

-- Crea la cuenta la primera vez que el usuario entra (S/ 10 000 ficticios).
create or replace function public.crear_cuenta(p_nombre text)
returns public.cuentas
language plpgsql security definer set search_path = public as $$
declare c public.cuentas;
begin
  if auth.uid() is null then raise exception 'Inicia sesión'; end if;
  insert into cuentas (user_id, nombre) values (auth.uid(), left(coalesce(p_nombre, ''), 60))
  on conflict (user_id) do nothing;
  select * into c from cuentas where user_id = auth.uid();
  return c;
end $$;

-- Compra o venta. Comisión simulada: 0,5 % con mínimo de S/ 5.
create or replace function public.operar(
  p_tipo text, p_tk text, p_cantidad integer, p_precio numeric, p_moneda text, p_tc numeric)
returns json
language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  c public.cuentas;
  p public.posiciones;
  v_tc numeric;
  v_monto numeric;
  v_com numeric;
  v_prom numeric;
  v_res numeric;
begin
  if uid is null then raise exception 'Inicia sesión'; end if;
  if p_tipo not in ('compra', 'venta') then raise exception 'Operación no válida'; end if;
  if p_cantidad is null or p_cantidad < 1 or p_cantidad > 10000000 then raise exception 'Cantidad no válida'; end if;
  if p_precio is null or p_precio <= 0 then raise exception 'Precio no válido'; end if;
  if p_moneda not in ('USD', 'PEN') then raise exception 'Moneda no válida'; end if;
  v_tc := case when p_moneda = 'USD' then p_tc else 1 end;
  if v_tc is null or v_tc <= 0 then raise exception 'Tipo de cambio no válido'; end if;

  select * into c from cuentas where user_id = uid for update;
  if not found then raise exception 'Primero crea tu cuenta'; end if;

  v_monto := round(p_cantidad * p_precio * v_tc, 2);
  v_com := round(greatest(5, v_monto * 0.005), 2);

  if p_tipo = 'compra' then
    if c.efectivo < v_monto + v_com then
      raise exception 'Saldo insuficiente: necesitas S/ % y tienes S/ %', v_monto + v_com, round(c.efectivo, 2);
    end if;
    update cuentas set efectivo = efectivo - v_monto - v_com where user_id = uid;
    insert into posiciones (user_id, tk, cantidad, costo) values (uid, p_tk, p_cantidad, v_monto + v_com)
    on conflict (user_id, tk) do update
      set cantidad = posiciones.cantidad + excluded.cantidad, costo = posiciones.costo + excluded.costo;
  else
    select * into p from posiciones where user_id = uid and tk = p_tk for update;
    if not found or p.cantidad < p_cantidad then
      raise exception 'Solo tienes % acciones de %', coalesce(p.cantidad, 0), p_tk;
    end if;
    v_prom := p.costo / p.cantidad;
    v_res := round(v_monto - v_com - v_prom * p_cantidad, 2);
    update cuentas set efectivo = efectivo + v_monto - v_com where user_id = uid;
    if p.cantidad = p_cantidad then
      delete from posiciones where user_id = uid and tk = p_tk;
    else
      update posiciones set cantidad = cantidad - p_cantidad, costo = costo - v_prom * p_cantidad
      where user_id = uid and tk = p_tk;
    end if;
  end if;

  insert into operaciones (user_id, tipo, tk, cantidad, precio, moneda, tc, monto, comision, resultado)
  values (uid, p_tipo, p_tk, p_cantidad, p_precio, p_moneda, v_tc, v_monto, v_com, v_res);

  return json_build_object('monto', v_monto, 'comision', v_com, 'resultado', v_res);
end $$;

-- Borra cartera e historial y empieza de nuevo con el capital elegido.
create or replace function public.reiniciar_cuenta(p_capital numeric)
returns public.cuentas
language plpgsql security definer set search_path = public as $$
declare c public.cuentas;
begin
  if auth.uid() is null then raise exception 'Inicia sesión'; end if;
  if p_capital is null or p_capital < 100 or p_capital > 10000000 then
    raise exception 'El capital debe estar entre S/ 100 y S/ 10 000 000';
  end if;
  delete from posiciones where user_id = auth.uid();
  delete from operaciones where user_id = auth.uid();
  update cuentas set capital = p_capital, efectivo = p_capital, creado = now()
  where user_id = auth.uid() returning * into c;
  return c;
end $$;

-- Cambia el nombre que se muestra en la app.
create or replace function public.cambiar_nombre(p_nombre text)
returns void
language sql security definer set search_path = public as $$
  update cuentas set nombre = left(p_nombre, 60) where user_id = auth.uid();
$$;

revoke all on function public.crear_cuenta(text) from public, anon;
revoke all on function public.operar(text, text, integer, numeric, text, numeric) from public, anon;
revoke all on function public.reiniciar_cuenta(numeric) from public, anon;
revoke all on function public.cambiar_nombre(text) from public, anon;
grant execute on function public.crear_cuenta(text) to authenticated;
grant execute on function public.operar(text, text, integer, numeric, text, numeric) to authenticated;
grant execute on function public.reiniciar_cuenta(numeric) to authenticated;
grant execute on function public.cambiar_nombre(text) to authenticated;

-- Avance en la sección Aprende.
create table if not exists public.progreso (
  user_id uuid not null references auth.users on delete cascade,
  leccion text not null,
  fecha timestamptz not null default now(),
  primary key (user_id, leccion)
);
alter table public.progreso enable row level security;
drop policy if exists "ver mi progreso" on public.progreso;
create policy "ver mi progreso" on public.progreso for select using (auth.uid() = user_id);
drop policy if exists "guardar mi progreso" on public.progreso;
create policy "guardar mi progreso" on public.progreso for insert with check (auth.uid() = user_id);

-- Acceso de la app (Data API) a las tablas: solo lectura, y guardar progreso.
grant usage on schema public to authenticated;
grant select on public.cuentas, public.posiciones, public.operaciones, public.progreso to authenticated;
grant insert on public.progreso to authenticated;
