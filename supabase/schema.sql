-- =============================================================================
-- SHREE GOVIND PURCHASE E-Commerce Database Schema for Supabase (PostgreSQL)
-- Platform Operator: SHREE GOVIND AGRO AND DEVELOPER LTD. (Company No. 16976893)
-- Safe to run multiple times (uses IF NOT EXISTS / DROP POLICY IF EXISTS).
-- =============================================================================

create extension if not exists "pgcrypto";

-- 1. Categories
create table if not exists public.categories (
  id text primary key,
  name text not null,
  slug text not null unique,
  description text not null default '',
  image text not null default '',
  featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 2. Collections
create table if not exists public.collections (
  id text primary key,
  name text not null,
  slug text not null unique,
  eyebrow text not null default '',
  description text not null default '',
  image text not null default '',
  cta_label text not null default 'Explore',
  created_at timestamptz not null default now()
);

-- 3. Products
create table if not exists public.products (
  id text primary key,
  sku text not null unique,
  name text not null,
  slug text not null unique,
  short_description text not null default '',
  description text not null default '',
  category_id text not null references public.categories(id) on delete restrict,
  category_slug text not null,
  category_name text not null,
  subcategory text not null default '',
  seo_title text,
  seo_description text,
  collection_slugs text[] not null default '{}',
  price numeric(10, 2) not null,
  sale_price numeric(10, 2),
  images text[] not null default '{}',
  sizes text[] not null default '{}',
  colors jsonb not null default '[]'::jsonb,
  stock_status text not null default 'in_stock' check (stock_status in ('in_stock', 'low_stock', 'out_of_stock')),
  stock_count integer not null default 10,
  featured boolean not null default false,
  new_arrival boolean not null default false,
  best_seller boolean not null default false,
  popularity_score integer not null default 80,
  rating numeric(3, 2) not null default 4.9,
  review_count integer not null default 0,
  specifications jsonb not null default '[]'::jsonb,
  care_instructions text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_products_category_slug on public.products (category_slug);
create index if not exists idx_products_featured on public.products (featured);
create index if not exists idx_products_new_arrival on public.products (new_arrival);
create index if not exists idx_products_best_seller on public.products (best_seller);

-- 4. Coupons / Privilege Codes
create table if not exists public.coupons (
  code text primary key,
  discount_type text not null check (discount_type in ('percentage', 'fixed')),
  value numeric(10, 2) not null,
  min_order_amount numeric(10, 2) not null default 0,
  description text not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 5. Customer Profiles (linked to auth.users)
create table if not exists public.customer_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text not null default '',
  last_name text not null default '',
  email text not null,
  phone text,
  default_shipping_address jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.customer_profiles (id, first_name, last_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'first_name', ''),
    coalesce(new.raw_user_meta_data ->> 'last_name', ''),
    coalesce(new.email, '')
  )
  on conflict (id) do update
    set email = excluded.email,
        first_name = coalesce(nullif(excluded.first_name, ''), public.customer_profiles.first_name),
        last_name = coalesce(nullif(excluded.last_name, ''), public.customer_profiles.last_name),
        updated_at = now();
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 6. Shopping Cart Items (persisted for logged-in users)
create table if not exists public.cart_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  item_key text not null,
  product_id text not null references public.products(id) on delete cascade,
  quantity integer not null check (quantity > 0),
  selected_size text not null default 'One Size',
  selected_color jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, item_key)
);

create index if not exists idx_cart_items_user_id on public.cart_items (user_id);

-- 7. Wishlists (persisted for logged-in users)
create table if not exists public.wishlists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id text not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, product_id)
);

create index if not exists idx_wishlists_user_id on public.wishlists (user_id);

-- 8. Orders & Order Items
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  user_id uuid references auth.users(id) on delete set null,
  customer_email text not null,
  shipping_address jsonb not null,
  delivery_method text not null,
  payment_method text not null,
  subtotal numeric(10, 2) not null,
  discount numeric(10, 2) not null default 0,
  coupon_code text,
  shipping_cost numeric(10, 2) not null default 0,
  total numeric(10, 2) not null,
  status text not null default 'confirmed',
  created_at timestamptz not null default now()
);

create index if not exists idx_orders_user_id on public.orders (user_id);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text not null references public.products(id) on delete restrict,
  name text not null,
  sku text not null,
  quantity integer not null check (quantity > 0),
  unit_price numeric(10, 2) not null,
  selected_size text,
  selected_color text,
  image text
);

create index if not exists idx_order_items_order_id on public.order_items (order_id);

-- 9. Newsletter Subscribers
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

-- 10. Customer Support Inquiries
create table if not exists public.support_inquiries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

-- =============================================================================
-- Row Level Security (RLS) Policies
-- =============================================================================

alter table public.categories enable row level security;
alter table public.collections enable row level security;
alter table public.products enable row level security;
alter table public.coupons enable row level security;
alter table public.customer_profiles enable row level security;
alter table public.cart_items enable row level security;
alter table public.wishlists enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.support_inquiries enable row level security;

-- Public Catalog Read Policies
drop policy if exists "Public read categories" on public.categories;
create policy "Public read categories" on public.categories
  for select using (true);

drop policy if exists "Public read collections" on public.collections;
create policy "Public read collections" on public.collections
  for select using (true);

drop policy if exists "Public read products" on public.products;
create policy "Public read products" on public.products
  for select using (true);

drop policy if exists "Public read active coupons" on public.coupons;
create policy "Public read active coupons" on public.coupons
  for select using (active = true);

-- Customer Profiles (Users manage only their own profile)
drop policy if exists "Users read own profile" on public.customer_profiles;
create policy "Users read own profile" on public.customer_profiles
  for select using (auth.uid() = id);

drop policy if exists "Users insert own profile" on public.customer_profiles;
create policy "Users insert own profile" on public.customer_profiles
  for insert with check (auth.uid() = id);

drop policy if exists "Users update own profile" on public.customer_profiles;
create policy "Users update own profile" on public.customer_profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- Cart Items (Authenticated user owns their cart rows)
drop policy if exists "Users read own cart" on public.cart_items;
create policy "Users read own cart" on public.cart_items
  for select using (auth.uid() = user_id);

drop policy if exists "Users insert own cart" on public.cart_items;
create policy "Users insert own cart" on public.cart_items
  for insert with check (auth.uid() = user_id);

drop policy if exists "Users update own cart" on public.cart_items;
create policy "Users update own cart" on public.cart_items
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "Users delete own cart" on public.cart_items;
create policy "Users delete own cart" on public.cart_items
  for delete using (auth.uid() = user_id);

-- Wishlists (Authenticated user owns their wishlist rows)
drop policy if exists "Users read own wishlist" on public.wishlists;
create policy "Users read own wishlist" on public.wishlists
  for select using (auth.uid() = user_id);

drop policy if exists "Users insert own wishlist" on public.wishlists;
create policy "Users insert own wishlist" on public.wishlists
  for insert with check (auth.uid() = user_id);

drop policy if exists "Users delete own wishlist" on public.wishlists;
create policy "Users delete own wishlist" on public.wishlists
  for delete using (auth.uid() = user_id);

-- Orders & Order Items
-- Users can create orders for themselves or as guests (user_id is null).
-- Only authenticated owners can read back their own orders.
drop policy if exists "Users or guests insert orders" on public.orders;
create policy "Users or guests insert orders" on public.orders
  for insert with check (user_id is null or auth.uid() = user_id);

drop policy if exists "Users read own orders" on public.orders;
create policy "Users read own orders" on public.orders
  for select using (auth.uid() = user_id);

drop policy if exists "Insert order items for own or guest order" on public.order_items;
create policy "Insert order items for own or guest order" on public.order_items
  for insert with check (
    exists (
      select 1 from public.orders o
      where o.id = order_id
        and (o.user_id is null or o.user_id = auth.uid())
    )
  );

drop policy if exists "Users read own order items" on public.order_items;
create policy "Users read own order items" on public.order_items
  for select using (
    exists (
      select 1 from public.orders o
      where o.id = order_id
        and o.user_id = auth.uid()
    )
  );

-- Newsletter & Support Inquiries (Insert-only publicly; authenticated users can read own inquiries)
drop policy if exists "Allow newsletter signup" on public.newsletter_subscribers;
create policy "Allow newsletter signup" on public.newsletter_subscribers
  for insert with check (true);

drop policy if exists "Allow support inquiry submission" on public.support_inquiries;
create policy "Allow support inquiry submission" on public.support_inquiries
  for insert with check (user_id is null or auth.uid() = user_id);

drop policy if exists "Users read own support inquiries" on public.support_inquiries;
create policy "Users read own support inquiries" on public.support_inquiries
  for select using (auth.uid() = user_id);
