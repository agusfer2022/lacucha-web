create schema if not exists private;
revoke all on schema private from public, anon;

-- Quién puede entrar y con qué rol. Se carga desde la administración, nunca desde la web.
create table public.equipo (
  usuario uuid primary key references auth.users (id) on delete cascade,
  nombre text not null check (char_length(nombre) between 1 and 60),
  rol text not null check (rol in ('admin', 'equipo'))
);

create function private.precios_validos(v jsonb) returns boolean
language sql immutable set search_path = '' as $$
  select coalesce(
    jsonb_typeof(v) = 'object'
    and jsonb_typeof(v -> 'vigencia') = 'string'
    and char_length(btrim(v ->> 'vigencia')) between 1 and 60
    and jsonb_typeof(v -> 'filas') = 'array'
    and jsonb_path_query_array(v, '$.filas[*].dias') = '[2, 3, 4, 5]'::jsonb
    and not jsonb_path_exists(v, '$.filas[*] ? (!(@.efectivo.type() == "number" && @.efectivo > 0 && @.efectivo < 1000000000 && @.efectivo.floor() == @.efectivo && @.lista.type() == "number" && @.lista > 0 && @.lista < 1000000000 && @.lista.floor() == @.lista))')
  , false)
$$;

-- Lo que muestra la web.
create table public.contenido (
  clave text primary key,
  valor jsonb not null,
  version integer not null default 1,
  actualizado timestamptz not null default now(),
  constraint contenido_valido check (clave = 'precios' and private.precios_validos(valor))
);

create table public.historial (
  id bigint generated always as identity primary key,
  clave text not null references public.contenido (clave) on delete cascade,
  valor jsonb not null,
  fecha timestamptz not null default now(),
  quien text not null
);
create index historial_clave_fecha on public.historial (clave, fecha desc);

create function private.rol() returns text
language sql stable security definer set search_path = '' as $$
  select rol from public.equipo where usuario = (select auth.uid())
$$;

create function private.antes_de_publicar() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.clave := old.clave;
  new.version := old.version + 1;
  new.actualizado := now();
  return new;
end $$;
create trigger antes_de_publicar before update on public.contenido for each row execute function private.antes_de_publicar();

create function private.anotar() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.historial (clave, valor, quien)
  values (new.clave, new.valor, coalesce((select nombre from public.equipo where usuario = (select auth.uid())), 'La web actual'));
  return null;
end $$;
create trigger anotar after insert or update on public.contenido for each row execute function private.anotar();

revoke all on all functions in schema private from public, anon, authenticated;
grant usage on schema private to authenticated;
grant execute on function private.rol(), private.precios_validos(jsonb) to authenticated;

alter table public.equipo enable row level security;
alter table public.contenido enable row level security;
alter table public.historial enable row level security;
revoke all on public.equipo, public.contenido, public.historial from anon, authenticated;
grant select on public.contenido to anon, authenticated;
grant update (valor) on public.contenido to authenticated;
grant select on public.equipo, public.historial to authenticated;

create policy "La web lee lo publicado" on public.contenido for select to anon, authenticated using (true);
create policy "Solo un admin publica" on public.contenido for update to authenticated using ((select private.rol()) = 'admin') with check ((select private.rol()) = 'admin');
create policy "Cada quien ve su rol" on public.equipo for select to authenticated using (usuario = (select auth.uid()));
create policy "El equipo ve el historial" on public.historial for select to authenticated using ((select private.rol()) is not null);

insert into public.contenido (clave, valor) values ('precios', '{"vigencia":"noviembre de 2026","filas":[{"dias":2,"efectivo":75000,"lista":83000},{"dias":3,"efectivo":93000,"lista":103000},{"dias":4,"efectivo":107000,"lista":119000},{"dias":5,"efectivo":123000,"lista":136000}]}');
