-- 05 · Cuenta en dólares: saldo en US$, cambio de moneda y compras de acciones de EE. UU. con dólares.
-- Ejecutar una vez en Supabase → SQL Editor. Se puede volver a ejecutar sin problemas.

alter table public.cuentas add column if not exists efectivo_usd numeric not null default 0;
alter table public.cuentas drop constraint if exists cuentas_efectivo_usd_pos;
alter table public.cuentas add constraint cuentas_efectivo_usd_pos check (efectivo_usd >= 0);

-- Historial de cambios de moneda.
create table if not exists public.cambios (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users on delete cascade,
  fecha timestamptz not null default now(),
  tipo text not null check (tipo in ('compra_usd', 'venta_usd')),
  usd numeric not null check (usd > 0),
  soles numeric not null check (soles > 0),
  tc numeric not null check (tc > 0)
);
create index if not exists cambios_user_fecha on public.cambios (user_id, fecha desc);
alter table public.cambios enable row level security;
drop policy if exists "ver mis cambios" on public.cambios;
create policy "ver mis cambios" on public.cambios for select using (auth.uid() = user_id);
grant select on public.cambios to authenticated;

-- Cambia soles a dólares (compra_usd: p_monto en soles) o dólares a soles (venta_usd: p_monto en dólares).
create or replace function public.cambiar_moneda(p_tipo text, p_monto numeric, p_tc numeric)
returns public.cuentas
language plpgsql security definer set search_path = public as $$
declare c public.cuentas; v_usd numeric; v_pen numeric;
begin
  if auth.uid() is null then raise exception 'Inicia sesión'; end if;
  if p_tipo not in ('compra_usd', 'venta_usd') then raise exception 'Operación no válida'; end if;
  if p_tc is null or p_tc < 2 or p_tc > 6 then raise exception 'Tipo de cambio no válido'; end if;
  if p_monto is null or p_monto < 1 or p_monto > 100000000 then raise exception 'Escribe un monto válido'; end if;
  select * into c from cuentas where user_id = auth.uid() for update;
  if not found then raise exception 'Primero crea tu cuenta'; end if;
  if p_tipo = 'compra_usd' then
    v_pen := round(p_monto, 2); v_usd := round(p_monto / p_tc, 2);
    if c.efectivo < v_pen then raise exception 'Solo tienes S/ % en soles', round(c.efectivo, 2); end if;
    update cuentas set efectivo = efectivo - v_pen, efectivo_usd = efectivo_usd + v_usd where user_id = auth.uid() returning * into c;
  else
    v_usd := round(p_monto, 2); v_pen := round(p_monto * p_tc, 2);
    if c.efectivo_usd < v_usd then raise exception 'Solo tienes US$ % en dólares', round(c.efectivo_usd, 2); end if;
    update cuentas set efectivo = efectivo + v_pen, efectivo_usd = efectivo_usd - v_usd where user_id = auth.uid() returning * into c;
  end if;
  insert into cambios (user_id, tipo, usd, soles, tc) values (auth.uid(), p_tipo, v_usd, v_pen, p_tc);
  return c;
end $$;
revoke all on function public.cambiar_moneda(text, numeric, numeric) from public, anon;
grant execute on function public.cambiar_moneda(text, numeric, numeric) to authenticated;

-- Comprar y vender: las acciones en dólares se pagan con el saldo en dólares.
-- Comisión: 0,5 % con mínimo S/ 5 (soles) o US$ 1.50 (dólares). Costos y resultados se guardan en soles.
create or replace function public.operar(
  p_tipo text, p_tk text, p_cantidad integer, p_precio numeric, p_moneda text, p_tc numeric)
returns json
language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  c public.cuentas;
  p public.posiciones;
  v_tc numeric; v_monto numeric; v_com numeric; v_prom numeric; v_res numeric;
  v_usd numeric; v_com_usd numeric;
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

  if p_moneda = 'USD' then
    v_usd := round(p_cantidad * p_precio, 2);
    v_com_usd := round(greatest(1.5, v_usd * 0.005), 2);
    v_monto := round(v_usd * v_tc, 2);
    v_com := round(v_com_usd * v_tc, 2);
  else
    v_monto := round(p_cantidad * p_precio, 2);
    v_com := round(greatest(5, v_monto * 0.005), 2);
  end if;

  if p_tipo = 'compra' then
    if p_moneda = 'USD' then
      if c.efectivo_usd < v_usd + v_com_usd then
        raise exception 'Te faltan dólares: necesitas US$ % y tienes US$ %. Cambia soles a dólares primero.', v_usd + v_com_usd, round(c.efectivo_usd, 2);
      end if;
      update cuentas set efectivo_usd = efectivo_usd - v_usd - v_com_usd where user_id = uid;
    else
      if c.efectivo < v_monto + v_com then
        raise exception 'Saldo insuficiente: necesitas S/ % y tienes S/ %', v_monto + v_com, round(c.efectivo, 2);
      end if;
      update cuentas set efectivo = efectivo - v_monto - v_com where user_id = uid;
    end if;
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
    if p_moneda = 'USD' then
      update cuentas set efectivo_usd = efectivo_usd + greatest(0, v_usd - v_com_usd) where user_id = uid;
    else
      update cuentas set efectivo = efectivo + greatest(0, v_monto - v_com) where user_id = uid;
    end if;
    if p.cantidad = p_cantidad then
      delete from posiciones where user_id = uid and tk = p_tk;
    else
      update posiciones set cantidad = cantidad - p_cantidad, costo = costo - v_prom * p_cantidad
      where user_id = uid and tk = p_tk;
    end if;
  end if;

  insert into operaciones (user_id, tipo, tk, cantidad, precio, moneda, tc, monto, comision, resultado)
  values (uid, p_tipo, p_tk, p_cantidad, p_precio, p_moneda, v_tc, v_monto, v_com, v_res);

  return json_build_object('monto', v_monto, 'comision', v_com, 'resultado', v_res, 'usd', v_usd, 'comision_usd', v_com_usd);
end $$;
revoke all on function public.operar(text, text, integer, numeric, text, numeric) from public, anon;
grant execute on function public.operar(text, text, integer, numeric, text, numeric) to authenticated;

-- Reiniciar también borra los dólares y el historial de cambios.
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
  delete from movimientos where user_id = auth.uid();
  delete from cambios where user_id = auth.uid();
  update cuentas set capital = p_capital, efectivo = p_capital, efectivo_usd = 0, creado = now()
  where user_id = auth.uid() returning * into c;
  return c;
end $$;
