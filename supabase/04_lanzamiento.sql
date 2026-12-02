-- Términos, comentarios y eliminación de cuenta. Ejecutar después de 03_fondos.sql.
alter table public.cuentas add column if not exists acepto_terminos timestamptz;

create or replace function public.aceptar_terminos()
returns void
language sql security definer set search_path = public as $$
  update cuentas set acepto_terminos = now() where user_id = auth.uid();
$$;
revoke all on function public.aceptar_terminos() from public, anon;
grant execute on function public.aceptar_terminos() to authenticated;

create table if not exists public.comentarios (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users on delete set null default auth.uid(),
  fecha timestamptz not null default now(),
  tipo text not null check (tipo in ('error', 'idea', 'otro')),
  mensaje text not null check (length(mensaje) between 3 and 2000),
  pantalla text check (length(pantalla) <= 60)
);
alter table public.comentarios enable row level security;
drop policy if exists "enviar comentario" on public.comentarios;
create policy "enviar comentario" on public.comentarios for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "ver mis comentarios" on public.comentarios;
create policy "ver mis comentarios" on public.comentarios for select to authenticated using (user_id = auth.uid());
grant select, insert on public.comentarios to authenticated;

-- Borra al usuario y, en cascada, su cuenta, cartera, historial y progreso.
create or replace function public.eliminar_mi_cuenta()
returns void
language plpgsql security definer set search_path = public, auth as $$
begin
  if auth.uid() is null then raise exception 'Inicia sesión'; end if;
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.eliminar_mi_cuenta() from public, anon;
grant execute on function public.eliminar_mi_cuenta() to authenticated;
