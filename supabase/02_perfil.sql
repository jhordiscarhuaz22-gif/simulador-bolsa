-- Perfil ampliado, foto y test de riesgo. Ejecutar después de schema.sql.

alter table public.cuentas
  add column if not exists apellidos text,
  add column if not exists celular text,
  add column if not exists ciudad text,
  add column if not exists ocupacion text,
  add column if not exists institucion text,
  add column if not exists nacimiento date,
  add column if not exists objetivo text,
  add column if not exists avatar_url text,
  add column if not exists riesgo_puntaje integer,
  add column if not exists riesgo_perfil text,
  add column if not exists riesgo_fecha timestamptz;

create or replace function public.actualizar_perfil(p_datos jsonb)
returns public.cuentas
language plpgsql security definer set search_path = public as $$
declare c public.cuentas; v_nac date;
begin
  if auth.uid() is null then raise exception 'Inicia sesión'; end if;
  begin
    v_nac := nullif(p_datos->>'nacimiento', '')::date;
  exception when others then raise exception 'Fecha de nacimiento no válida';
  end;
  if v_nac is not null and (v_nac > current_date or v_nac < date '1900-01-01') then
    raise exception 'Fecha de nacimiento no válida';
  end if;
  update cuentas set
    nombre      = left(nullif(trim(p_datos->>'nombre'), ''), 60),
    apellidos   = left(nullif(trim(p_datos->>'apellidos'), ''), 80),
    celular     = left(nullif(trim(p_datos->>'celular'), ''), 20),
    ciudad      = left(nullif(trim(p_datos->>'ciudad'), ''), 60),
    ocupacion   = left(nullif(trim(p_datos->>'ocupacion'), ''), 60),
    institucion = left(nullif(trim(p_datos->>'institucion'), ''), 80),
    nacimiento  = v_nac,
    objetivo    = left(nullif(trim(p_datos->>'objetivo'), ''), 160)
  where user_id = auth.uid() returning * into c;
  return c;
end $$;

create or replace function public.guardar_foto(p_url text)
returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'Inicia sesión'; end if;
  if p_url is not null and (length(p_url) > 400 or p_url not like 'https://%') then
    raise exception 'Dirección de foto no válida';
  end if;
  update cuentas set avatar_url = p_url where user_id = auth.uid();
end $$;

-- 8 preguntas de 1 a 3 puntos: 8-13 conservador, 14-19 moderado, 20-24 arriesgado.
create or replace function public.guardar_riesgo(p_puntaje integer)
returns text
language plpgsql security definer set search_path = public as $$
declare v_perfil text;
begin
  if auth.uid() is null then raise exception 'Inicia sesión'; end if;
  if p_puntaje is null or p_puntaje < 8 or p_puntaje > 24 then raise exception 'Puntaje no válido'; end if;
  v_perfil := case when p_puntaje <= 13 then 'Conservador' when p_puntaje <= 19 then 'Moderado' else 'Arriesgado' end;
  update cuentas set riesgo_puntaje = p_puntaje, riesgo_perfil = v_perfil, riesgo_fecha = now()
  where user_id = auth.uid();
  return v_perfil;
end $$;

revoke all on function public.actualizar_perfil(jsonb) from public, anon;
revoke all on function public.guardar_foto(text) from public, anon;
revoke all on function public.guardar_riesgo(integer) from public, anon;
grant execute on function public.actualizar_perfil(jsonb) to authenticated;
grant execute on function public.guardar_foto(text) to authenticated;
grant execute on function public.guardar_riesgo(integer) to authenticated;

-- Fotos de perfil: carpeta propia por usuario, lectura pública, máx. 2 MB.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', true, 2097152, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

drop policy if exists "avatar ver propio" on storage.objects;
create policy "avatar ver propio" on storage.objects for select to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "avatar subir propio" on storage.objects;
create policy "avatar subir propio" on storage.objects for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "avatar cambiar propio" on storage.objects;
create policy "avatar cambiar propio" on storage.objects for update to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "avatar borrar propio" on storage.objects;
create policy "avatar borrar propio" on storage.objects for delete to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
