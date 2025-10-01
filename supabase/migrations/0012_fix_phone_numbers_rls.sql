-- Drop the old, conflicting RLS policies for selecting phone numbers.
-- It's safe to ignore errors if the policies don't exist.
DROP POLICY IF EXISTS "Authenticated users can view available numbers." ON public.phone_numbers;
DROP POLICY IF EXISTS "Users can view their own in_use numbers." ON public.phone_numbers;

-- Create a new, consolidated policy for viewing phone numbers.
-- This allows any authenticated user to see numbers that are 'available'
-- OR numbers that they have personally purchased (their user_id is on the record).
CREATE POLICY "Users can view available numbers and their own purchases."
ON public.phone_numbers
FOR SELECT
TO authenticated
USING (
  (status = 'available'::public.number_status) OR (auth.uid() = user_id)
);