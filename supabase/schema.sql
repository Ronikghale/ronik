create table if not exists public.visitor_comments (
 id bigint generated always as identity primary key,
 name text not null check (char_length(name) between 2 and 60),
 message text not null check (char_length(message) between 5 and 500),
 approved boolean not null default false,
 created_at timestamptz not null default now()
);
alter table public.visitor_comments enable row level security;
-- No public policies: only the server-side service role can access this table.
-- Moderate from the Supabase dashboard by setting approved = true.
