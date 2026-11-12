create type public.app_role as enum ('admin');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "read own roles" on public.user_roles for select to authenticated using (auth.uid() = user_id);

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

-- The first account ever created becomes the site owner (admin).
create or replace function public.assign_first_admin()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.user_roles where role = 'admin') then
    insert into public.user_roles (user_id, role) values (new.id, 'admin');
  end if;
  return new;
end $$;
create trigger on_auth_user_created_admin after insert on auth.users
for each row execute function public.assign_first_admin();

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  category text not null default 'business',
  name_en text not null default '',
  name_ar text not null default '',
  tagline_en text not null default '',
  tagline_ar text not null default '',
  description_en text not null default '',
  description_ar text not null default '',
  features_en text[] not null default '{}',
  features_ar text[] not null default '{}',
  tech text[] not null default '{}',
  demo_url text not null default '',
  github_url text,
  image_url text,
  featured boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
grant select on public.projects to anon, authenticated;
grant insert, update, delete on public.projects to authenticated;
grant all on public.projects to service_role;
alter table public.projects enable row level security;
create policy "public read projects" on public.projects for select to anon, authenticated using (true);
create policy "admin insert projects" on public.projects for insert to authenticated with check (public.has_role(auth.uid(), 'admin'));
create policy "admin update projects" on public.projects for update to authenticated using (public.has_role(auth.uid(), 'admin'));
create policy "admin delete projects" on public.projects for delete to authenticated using (public.has_role(auth.uid(), 'admin'));

create table public.site_settings (
  key text primary key,
  value text not null default ''
);
grant select on public.site_settings to anon, authenticated;
grant insert, update, delete on public.site_settings to authenticated;
grant all on public.site_settings to service_role;
alter table public.site_settings enable row level security;
create policy "public read settings" on public.site_settings for select to anon, authenticated using (true);
create policy "admin insert settings" on public.site_settings for insert to authenticated with check (public.has_role(auth.uid(), 'admin'));
create policy "admin update settings" on public.site_settings for update to authenticated using (public.has_role(auth.uid(), 'admin'));
create policy "admin delete settings" on public.site_settings for delete to authenticated using (public.has_role(auth.uid(), 'admin'));

create policy "public read project images" on storage.objects for select using (bucket_id = 'project-images');
create policy "admin upload project images" on storage.objects for insert to authenticated with check (bucket_id = 'project-images' and public.has_role(auth.uid(), 'admin'));
create policy "admin update project images" on storage.objects for update to authenticated using (bucket_id = 'project-images' and public.has_role(auth.uid(), 'admin'));
create policy "admin delete project images" on storage.objects for delete to authenticated using (bucket_id = 'project-images' and public.has_role(auth.uid(), 'admin'));