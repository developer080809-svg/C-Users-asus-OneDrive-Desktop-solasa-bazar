create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text,
  phone text,
  address text,
  updated_at timestamptz default now()
);

alter table public.profiles add column if not exists id uuid;
alter table public.profiles add column if not exists name text;
alter table public.profiles add column if not exists phone text;
alter table public.profiles add column if not exists address text;
alter table public.profiles add column if not exists updated_at timestamptz default now();

alter table public.profiles drop column if exists role;

create table if not exists public.app_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  is_admin boolean not null default false
);

create table if not exists public.products (
  id text primary key,
  name text not null,
  en text,
  category text not null,
  emoji text,
  photo text,
  unit text not null default 'kg',
  qty numeric[] not null default '{}',
  price numeric[] not null default '{}',
  base_price numeric default 0,
  auto_calculate boolean default false,
  discount_enabled boolean default false,
  discount_percent numeric default 0,
  is_active boolean default true,
  updated_at timestamptz default now()
);

alter table public.products add column if not exists is_active boolean default true;
alter table public.products drop column if exists active;

create table if not exists public.kits (
  id text primary key,
  name text not null,
  description text,
  price numeric not null default 0,
  emoji text,
  items text[] not null default '{}',
  is_active boolean default true,
  updated_at timestamptz default now()
);

alter table public.kits add column if not exists is_active boolean default true;
alter table public.kits drop column if exists active;

create table if not exists public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  label text,
  address text not null,
  phone text,
  is_default boolean default false,
  created_at timestamptz default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  user_id uuid references auth.users(id),
  items jsonb not null default '[]',
  total numeric not null default 0,
  status text not null default 'Ordered',
  payment_method text not null default 'COD',
  payment_status text not null default 'Due',
  address_id uuid references public.addresses(id),
  created_at timestamptz default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text,
  name text not null,
  quantity numeric not null default 0,
  unit text,
  price numeric not null default 0,
  count integer not null default 1
);

alter table public.order_items add column if not exists id uuid;
alter table public.order_items add column if not exists order_id uuid;
alter table public.order_items add column if not exists product_id text;
alter table public.order_items add column if not exists name text;
alter table public.order_items add column if not exists quantity numeric default 0;
alter table public.order_items add column if not exists unit text;
alter table public.order_items add column if not exists price numeric default 0;
alter table public.order_items add column if not exists count integer default 1;

create table if not exists public.payment_transactions (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders(id),
  provider text not null default 'PhonePe',
  provider_transaction_id text,
  amount numeric not null,
  status text not null default 'Pending',
  raw_status text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.payment_transactions add column if not exists id uuid;
alter table public.payment_transactions add column if not exists order_id uuid;
alter table public.payment_transactions add column if not exists provider text;
alter table public.payment_transactions add column if not exists provider_transaction_id text;
alter table public.payment_transactions add column if not exists amount numeric;
alter table public.payment_transactions add column if not exists status text;
alter table public.payment_transactions add column if not exists raw_status text;
alter table public.payment_transactions add column if not exists created_at timestamptz default now();
alter table public.payment_transactions add column if not exists updated_at timestamptz default now();

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles(id, name, phone, address)
  values (new.id, coalesce(new.raw_user_meta_data->>'name','Customer'), new.raw_user_meta_data->>'phone', new.raw_user_meta_data->>'address')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists(select 1 from public.app_roles where user_id = auth.uid() and is_admin);
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

alter table public.profiles enable row level security;
alter table public.app_roles enable row level security;
alter table public.products enable row level security;
alter table public.kits enable row level security;
alter table public.addresses enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payment_transactions enable row level security;

drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile" on public.profiles for select to authenticated using (id=auth.uid() or public.is_admin());

drop policy if exists "Users insert own profile" on public.profiles;
create policy "Users insert own profile" on public.profiles for insert to authenticated with check (id=auth.uid());

drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile" on public.profiles for update to authenticated using (id=auth.uid()) with check (id=auth.uid());

revoke all on table public.app_roles from anon, authenticated;
drop policy if exists "Users read own app role" on public.app_roles;

revoke update on table public.profiles from authenticated;
grant update (name, phone, address) on table public.profiles to authenticated;

drop policy if exists "Public read products" on public.products;
create policy "Public read products" on public.products for select to anon, authenticated using (is_active);
drop policy if exists "Admin manage products" on public.products;
create policy "Admin manage products" on public.products for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public read kits" on public.kits;
create policy "Public read kits" on public.kits for select to anon, authenticated using (is_active);
drop policy if exists "Admin manage kits" on public.kits;
create policy "Admin manage kits" on public.kits for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Users manage addresses" on public.addresses;
create policy "Users manage addresses" on public.addresses for all to authenticated using (user_id=auth.uid() or public.is_admin()) with check (user_id=auth.uid() or public.is_admin());

drop policy if exists "Users read own orders" on public.orders;
create policy "Users read own orders" on public.orders for select to authenticated using (user_id=auth.uid() or public.is_admin());
drop policy if exists "Users insert own orders" on public.orders;
create policy "Users insert own orders" on public.orders for insert to authenticated, anon with check (user_id is null or user_id=auth.uid());
drop policy if exists "Admin update orders" on public.orders;
create policy "Admin update orders" on public.orders for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Users read order items" on public.order_items;
create policy "Users read order items" on public.order_items for select to authenticated using (exists(select 1 from public.orders o where o.id=public.order_items.order_id and (o.user_id=auth.uid() or public.is_admin())));
drop policy if exists "Users insert order items" on public.order_items;
create policy "Users insert order items" on public.order_items for insert to authenticated, anon with check (exists(select 1 from public.orders o where o.id=public.order_items.order_id and (o.user_id is null or o.user_id=auth.uid())));
drop policy if exists "Admin update order items" on public.order_items;
create policy "Admin update order items" on public.order_items for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Users read own payment transactions" on public.payment_transactions;
create policy "Users read own payment transactions" on public.payment_transactions for select to authenticated using (public.is_admin() or exists(select 1 from public.orders o where o.id=public.payment_transactions.order_id and o.user_id=auth.uid()));

drop policy if exists "Create payment transactions" on public.payment_transactions;
create policy "Create payment transactions" on public.payment_transactions for insert to authenticated, anon
with check (exists(select 1 from public.orders o where o.id=public.payment_transactions.order_id and (o.user_id is null or o.user_id=auth.uid())));
