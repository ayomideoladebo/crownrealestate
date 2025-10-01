-- Add provider_sms_id to the sms_messages table to prevent duplicates
alter table public.sms_messages
add column provider_sms_id integer,
add constraint unique_provider_sms_id unique (provider_sms_id);