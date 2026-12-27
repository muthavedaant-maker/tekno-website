-- Buyer requests and seller inventory live in separate tables.
-- Only the server's secret key can reach them: row level security is on and no policy is defined.
create sequence public.rfq_number;
create sequence public.inventory_number;

create type public.rfq_status as enum
  ('new', 'under_review', 'sourcing', 'supplier_pricing_received', 'quoted', 'negotiating', 'won', 'lost', 'fulfilled');

create table public.rfqs (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique default 'TKN-RFQ-' || lpad(nextval('public.rfq_number')::text, 6, '0'),
  submission uuid not null unique,
  created_at timestamptz not null default now(),
  status public.rfq_status not null default 'new',
  owner text,
  next_action text,
  company text generated always as (payload ->> 'company') stored,
  email text generated always as (payload ->> 'email') stored,
  payload jsonb not null,
  files jsonb not null default '[]'
);

create table public.inventory_offers (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique default 'TKN-INV-' || lpad(nextval('public.inventory_number')::text, 6, '0'),
  submission uuid not null unique,
  created_at timestamptz not null default now(),
  status text not null default 'new',
  owner text,
  next_action text,
  company text generated always as (payload ->> 'company') stored,
  email text generated always as (payload ->> 'email') stored,
  payload jsonb not null,
  files jsonb not null default '[]'
);

create index on public.rfqs (status, created_at desc);
create index on public.inventory_offers (status, created_at desc);

alter table public.rfqs enable row level security;
alter table public.inventory_offers enable row level security;

create function public.submit_intake(p_kind text, p_submission uuid, p_payload jsonb, p_files jsonb)
returns table (reference text, duplicate boolean)
language plpgsql
set search_path = ''
as $$
declare
  v_reference text;
begin
  if p_kind = 'rfq' then
    insert into public.rfqs (submission, payload, files) values (p_submission, p_payload, p_files)
      on conflict (submission) do nothing returning rfqs.reference into v_reference;
    if v_reference is null then
      return query select r.reference, true from public.rfqs r where r.submission = p_submission;
      return;
    end if;
  elsif p_kind = 'inventory' then
    insert into public.inventory_offers (submission, payload, files) values (p_submission, p_payload, p_files)
      on conflict (submission) do nothing returning inventory_offers.reference into v_reference;
    if v_reference is null then
      return query select o.reference, true from public.inventory_offers o where o.submission = p_submission;
      return;
    end if;
  else
    raise exception 'unknown intake kind %', p_kind;
  end if;
  return query select v_reference, false;
end;
$$;

revoke execute on function public.submit_intake(text, uuid, jsonb, jsonb) from public, anon, authenticated;
grant execute on function public.submit_intake(text, uuid, jsonb, jsonb) to service_role;
grant all on public.rfqs, public.inventory_offers to service_role;
grant usage on sequence public.rfq_number, public.inventory_number to service_role;

insert into storage.buckets (id, name, public, file_size_limit) values ('intake', 'intake', false, 5242880);
