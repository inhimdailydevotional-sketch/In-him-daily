-- Remove the overly-permissive public INSERT policy.
-- All inserts to subscribers come exclusively from the send-free-sample
-- edge function which uses SUPABASE_SERVICE_ROLE_KEY (bypasses RLS), so
-- no anon/authenticated INSERT policy is needed.
DROP POLICY IF EXISTS "public_insert_subscribers" ON subscribers;
