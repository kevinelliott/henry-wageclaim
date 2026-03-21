-- wage_analyses table
create table wage_analyses (
  id uuid primary key default gen_random_uuid(),
  session_id text unique not null,
  state text not null,
  violation_type text not null,
  hourly_rate numeric,
  hours_per_week numeric,
  months_employed numeric,
  back_wages numeric,
  liquidated_damages numeric,
  total_owed numeric,
  created_at timestamptz default now()
);

-- purchases table
create table purchases (
  id uuid primary key default gen_random_uuid(),
  session_id text not null references wage_analyses(session_id),
  stripe_session_id text unique,
  stripe_customer_id text,
  amount_cents integer,
  status text default 'pending',
  purchased_at timestamptz,
  created_at timestamptz default now()
);
