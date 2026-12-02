-- Depósitos y retiros de dinero ficticio. Ejecutar después de 02_perfil.sql.
create table if not exists public.movimientos (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users on delete cascade,
  fecha timestamptz not null default now(),
  tipo text not null check (tipo in ('deposito', 'retiro')),
  monto numeric not null check (monto > 0)
);
create index if not exists movimientos_user_fecha on public.movimientos (user_id, fecha desc);
alter table public.movimientos enable row level security;
drop policy if exists "ver mis movimientos" on public.movimientos;
create policy "ver mis movimientos" on public.movimientos for select using (auth.uid() = user_id);
grant select on public.movimientos to authenticated;

-- capital = dinero aportado en total (inicial + depósitos - retiros); la ganancia es valor - capital.
create or replace function public.mover_fondos(p_tipo text, p_monto numeric)
returns public.cuentas
language plpgsql security definer set search_path = public as $$
declare c public.cuentas; v numeric := round(p_monto, 2);
begin
  if auth.uid() is null then raise exception 'Inicia sesión'; end if;
  if p_tipo not in ('deposito', 'retiro') then raise exception 'Operación no válida'; end if;
  if v is null or v < 1 or v > 1000000 then raise exception 'El monto debe estar entre S/ 1 y S/ 1 000 000'; end if;
  select * into c from cuentas where user_id = auth.uid() for update;
  if not found then raise exception 'Primero crea tu cuenta'; end if;
  if p_tipo = 'deposito' then
    if c.capital + v > 10000000 then raise exception 'Llegaste al máximo de S/ 10 000 000 aportados'; end if;
    update cuentas set efectivo = efectivo + v, capital = capital + v where user_id = auth.uid() returning * into c;
  else
    if c.efectivo < v then raise exception 'Solo tienes S/ % en efectivo para retirar', round(c.efectivo, 2); end if;
    update cuentas set efectivo = efectivo - v, capital = capital - v where user_id = auth.uid() returning * into c;
  end if;
  insert into movimientos (user_id, tipo, monto) values (auth.uid(), p_tipo, v);
  return c;
end $$;
revoke all on function public.mover_fondos(text, numeric) from public, anon;
grant execute on function public.mover_fondos(text, numeric) to authenticated;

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
  update cuentas set capital = p_capital, efectivo = p_capital, creado = now()
  where user_id = auth.uid() returning * into c;
  return c;
end $$;
