-- Create the user roles enum
create type public.user_role as enum ('user', 'admin');

-- Create the profiles table
create table public.profiles (
  id uuid not null references auth.users on delete cascade,
  updated_at timestamp with time zone,
  username text unique,
  full_name text,
  avatar_url text,
  wallet_balance numeric(10, 2) not null default 0.00,
  role public.user_role not null default 'user'::public.user_role,

  primary key (id),
  constraint username_length check (char_length(username) >= 3)
);

-- Set up Row Level Security (RLS)
alter table public.profiles enable row level security;

-- Policy: Users can view their own profile
create policy "Users can view their own profile."
on public.profiles for select
using (auth.uid() = id);

-- Policy: Users can update their own profile
create policy "Users can update their own profile."
on public.profiles for update
using (auth.uid() = id);

-- Function to create a profile for a new user
create function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, username)
  values (new.id, new.email);
  return new;
end;
$$;

-- Trigger to execute the function on user creation
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Allow anon and authenticated users to call the function
grant execute on function public.handle_new_user() to anon, authenticated;