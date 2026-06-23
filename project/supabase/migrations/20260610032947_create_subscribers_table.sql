/*
# Create subscribers table

## Purpose
Stores email subscribers who request the free 7-day devotional sample.
Single-tenant design — no user accounts required.

## New Tables

### `subscribers`
- `id` — UUID primary key
- `first_name` — Subscriber's first name (text, not null)
- `email` — Email address, unique (text, not null)
- `sample_sent` — Whether the sample email was successfully sent (boolean, default false)
- `source` — Where they signed up from (text, default 'website')
- `created_at` — Timestamp of signup

## Security
- RLS enabled on `subscribers`
- INSERT allowed for anon + authenticated (public signup form, no login required)
- SELECT/UPDATE/DELETE restricted to service role only (backend only)

## Notes
1. Duplicate emails are handled via UNIQUE constraint on `email`
2. `sample_sent` is updated by the edge function after the email is dispatched
3. No auth required — this is a public subscriber capture form
*/

CREATE TABLE IF NOT EXISTS subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  email text UNIQUE NOT NULL,
  sample_sent boolean NOT NULL DEFAULT false,
  source text NOT NULL DEFAULT 'website',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;

-- Allow public form submissions to insert
DROP POLICY IF EXISTS "public_insert_subscribers" ON subscribers;
CREATE POLICY "public_insert_subscribers" ON subscribers
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

-- Only service role can read subscriber data (admin use only)
DROP POLICY IF EXISTS "service_select_subscribers" ON subscribers;
CREATE POLICY "service_select_subscribers" ON subscribers
  FOR SELECT TO authenticated
  USING (false);

CREATE INDEX IF NOT EXISTS subscribers_email_idx ON subscribers (email);
CREATE INDEX IF NOT EXISTS subscribers_created_at_idx ON subscribers (created_at DESC);
