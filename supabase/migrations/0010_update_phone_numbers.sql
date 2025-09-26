-- Add user_id and provider_order_id to the phone_numbers table
alter table public.phone_numbers
add column user_id uuid references public.profiles(id) on delete set null,
add column provider_order_id integer;

-- Add a new RLS policy for users to see their own 'in_use' numbers
create policy "Users can view their own in_use numbers."
on public.phone_numbers for select
to authenticated
using (auth.uid() = user_id);

-- Add a new RLS policy for users to see their own transactions
-- This is a more specific policy than the previous one, and is needed for the purchase logic
create policy "Users can see their own transactions."
on public.transactions for select
to authenticated
using (auth.uid() = user_id);

-- Allow admins to update phone number status
create policy "Admins can update phone number status."
on public.phone_numbers for update
to authenticated
using (
  (select role from public.profiles where id = auth.uid()) = 'admin'::public.user_role
)
with check (
  (select role from public.profiles where id = auth.uid()) = 'admin'::public.user_role
);