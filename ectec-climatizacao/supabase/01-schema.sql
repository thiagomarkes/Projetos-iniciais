-- Execute uma única vez no SQL Editor do Supabase.
create table public.admins (user_id uuid primary key references auth.users(id) on delete cascade);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from admins where user_id = auth.uid()) $$;

create table public.settings (id int primary key default 1 check (id = 1), data jsonb not null default '{}');

create table public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null, icon text not null default 'wrench', summary text not null default '',
  description text not null default '', benefits text not null default '', image_url text not null default '',
  published boolean not null default true, sort int not null default 0
);
create table public.categories (id uuid primary key default gen_random_uuid(), name text not null unique, sort int not null default 0);
create table public.works (
  id uuid primary key default gen_random_uuid(), title text not null, description text not null default '',
  category_id uuid references public.categories(id) on delete set null,
  published boolean not null default true, created_at timestamptz not null default now()
);
create table public.work_media (
  id uuid primary key default gen_random_uuid(),
  work_id uuid not null references public.works(id) on delete cascade,
  kind text not null check (kind in ('image','video','youtube')),
  stage text not null default 'normal' check (stage in ('normal','antes','depois')),
  url text not null check (url ~ '^https://'), sort int not null default 0
);
create table public.testimonials (
  id uuid primary key default gen_random_uuid(), name text not null, photo_url text,
  rating int not null check (rating between 1 and 5), comment text not null,
  review_date date not null default current_date, published boolean not null default true
);
create table public.quotes (
  id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(),
  name text not null, phone text not null, email text not null default '', service text not null,
  equipment text not null, btus text not null default '', region text not null, description text not null,
  photos text[] not null default '{}', status text not null default 'novo' check (status in ('novo','em contato','concluído'))
);

-- Limite de envios do formulário (proteção contra abuso)
create table public.rate_hits (key text not null, at timestamptz not null default now());
create index on public.rate_hits (key, at);
create or replace function public.register_hit(p_key text, p_max int, p_minutes int) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  perform pg_advisory_xact_lock(hashtext(p_key));
  delete from rate_hits where at < now() - interval '1 day';
  if (select count(*) from rate_hits where key = p_key and at > now() - make_interval(mins => p_minutes)) >= p_max then
    return false;
  end if;
  insert into rate_hits (key) values (p_key);
  return true;
end $$;
revoke all on function public.register_hit(text,int,int) from public, anon, authenticated;
grant execute on function public.register_hit(text,int,int) to service_role;

-- Permissões (RLS): visitantes só leem o que está publicado; só administradores alteram.
do $$ declare t text; begin
  foreach t in array array['admins','settings','services','categories','works','work_media','testimonials','quotes','rate_hits'] loop
    execute format('alter table public.%I enable row level security', t);
  end loop;
  foreach t in array array['settings','services','categories','works','work_media','testimonials','quotes'] loop
    execute format('create policy admin_all on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;
create policy public_read on public.settings for select using (true);
create policy public_read on public.categories for select using (true);
create policy public_read on public.services for select using (published);
create policy public_read on public.works for select using (published);
create policy public_read on public.testimonials for select using (published);
create policy public_read on public.work_media for select
  using (exists (select 1 from public.works w where w.id = work_id and w.published));

-- Arquivos: "media" é público (site); "quotes" é privado (fotos enviadas por clientes).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('media', 'media', true, 52428800, array['image/jpeg','image/png','image/webp','video/mp4']),
  ('quotes', 'quotes', false, 5242880, array['image/jpeg','image/png','image/webp']);
create policy admin_media on storage.objects for all to authenticated
  using (bucket_id in ('media','quotes') and public.is_admin())
  with check (bucket_id in ('media','quotes') and public.is_admin());
