-- Create the site_settings table
create table public.site_settings (
  key text not null primary key,
  value jsonb,
  updated_at timestamp with time zone not null default now()
);

-- Set up Row Level Security (RLS)
alter table public.site_settings enable row level security;

-- No public access is allowed by default.
-- Only admins should be able to interact with this table.

-- Policy: Admins have full access to site settings
create policy "Admins can manage site settings."
on public.site_settings for all
to authenticated
using (
  (select role from public.profiles where id = auth.uid()) = 'admin'::public.user_role
)
with check (
  (select role from public.profiles where id = auth.uid()) = 'admin'::public.user_role
);

-- Insert some default settings
insert into public.site_settings (key, value)
values
  ('maintenance_mode', '{"enabled": false}'),
  ('site_logo_url', '{"url": "/logo.png"}'),
  ('default_theme', '{"theme": "dark"}')
on conflict (key) do nothing;