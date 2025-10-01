-- Create the increment_wallet function
create or replace function public.increment_wallet(
  user_id_input uuid,
  amount_input numeric
)
returns void
language plpgsql
security definer -- This allows the function to run with the privileges of the user who defined it (the postgres user)
as $$
begin
  update public.profiles
  set wallet_balance = wallet_balance + amount_input
  where id = user_id_input;
end;
$$;

-- Grant execute permission to the service_role
grant execute on function public.increment_wallet(uuid, numeric) to service_role;