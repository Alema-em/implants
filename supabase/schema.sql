-- IMPLANTS — Supabase schema (run in SQL editor or via CLI)
-- https://supabase.com/dashboard/project/_/sql

create extension if not exists "pgcrypto";

-- Products
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  sku text unique not null,
  index_label text not null,
  name text not null,
  category text not null default 'Planter',
  material text not null,
  finish text not null,
  color text not null,
  price_inr integer not null check (price_inr > 0),
  compare_at_price_inr integer check (compare_at_price_inr is null or compare_at_price_inr > 0),
  description_short text not null,
  description_long text not null,
  height_cm numeric(6, 2) not null,
  diameter_cm numeric(6, 2) not null,
  weight_kg numeric(6, 2) not null,
  drainage_hole boolean not null default true,
  placement text not null check (placement in ('indoor', 'outdoor', 'both')),
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  featured boolean not null default false,
  bestseller boolean not null default false,
  vibe text,
  image_url text not null,
  images text[] not null default '{}',
  box_length_cm numeric(6, 2) not null,
  box_width_cm numeric(6, 2) not null,
  box_height_cm numeric(6, 2) not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Orders
create type public.order_status as enum (
  'pending',
  'paid',
  'packed',
  'shipped',
  'delivered',
  'cancelled',
  'refunded'
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number serial unique,
  status public.order_status not null default 'pending',
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  shipping_address jsonb not null,
  subtotal_inr integer not null,
  shipping_inr integer not null default 0,
  total_inr integer not null,
  razorpay_order_id text,
  razorpay_payment_id text,
  shiprocket_order_id text,
  tracking_id text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  product_sku text not null,
  quantity integer not null check (quantity > 0),
  unit_price_inr integer not null,
  line_total_inr integer not null,
  created_at timestamptz not null default now()
);

-- Updated_at trigger
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists products_updated_at on public.products;
create trigger products_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

drop trigger if exists orders_updated_at on public.orders;
create trigger orders_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();

-- Row Level Security
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- Public read for active products
create policy "products_public_read"
  on public.products for select
  using (is_active = true);

-- Orders: no public access (service role / admin only for writes)
create policy "orders_no_public"
  on public.orders for all
  using (false);

create policy "order_items_no_public"
  on public.order_items for all
  using (false);

-- Indexes
create index if not exists products_slug_idx on public.products (slug);
create index if not exists products_featured_idx on public.products (featured) where is_active;
create index if not exists orders_status_idx on public.orders (status);
create index if not exists orders_created_idx on public.orders (created_at desc);

-- Customer feedback (service role insert only)
create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  order_number text,
  rating integer not null check (rating between 1 and 5),
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.feedback enable row level security;

create policy "feedback_no_public"
  on public.feedback for all
  using (false);
