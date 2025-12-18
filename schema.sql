-- Create a table for users
create table public.users (
  id uuid default gen_random_uuid() primary key,
  google_id text unique not null,
  email text unique not null,
  name text,
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Set up Row Level Security (RLS)
-- For now, we'll enable read access for everyone, but you might want to restrict this in production
alter table public.users enable row level security;

create policy "Users are viewable by everyone"
  on public.users for select
  using ( true );

create policy "Users can insert their own profile."
  on public.users for insert
  with check ( true );

create policy "Users can update own profile."
  on public.users for update
  using ( true );
