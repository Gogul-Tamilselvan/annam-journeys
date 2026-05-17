-- ============================================
-- Supabase Schema for Sree Annam Travels
-- Run this in your Supabase SQL Editor
-- ============================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================
-- SERVICES TABLE
-- ============================================
create table if not exists public.services (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  icon text not null default '📦',
  status text not null default 'Active' check (status in ('Active', 'Inactive')),
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- ============================================
-- PACKAGES TABLE
-- ============================================
create table if not exists public.packages (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  slug text unique not null,
  duration text not null,
  price text not null,
  destinations integer not null default 0,
  tag text default 'Pilgrimage',
  "desc" text,
  details text,
  itinerary jsonb default '[]'::jsonb,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- ============================================
-- VEHICLES TABLE
-- ============================================
create table if not exists public.vehicles (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  slug text unique not null,
  plate text not null,
  capacity integer not null,
  status text not null default 'Available' check (status in ('Available', 'On Trip', 'Maintenance')),
  description text,
  image_url text,
  images jsonb default '[]'::jsonb,
  features jsonb default '[]'::jsonb,
  specs jsonb default '{}'::jsonb,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- ============================================
-- TARIFFS TABLE
-- ============================================
create table if not exists public.tariffs (
  id uuid default uuid_generate_v4() primary key,
  vehicle text not null,
  ac text not null,
  non_ac text not null,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- ============================================
-- SEO PAGES TABLE
-- ============================================
create table if not exists public.seo_pages (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  slug text unique not null,
  meta_title text,
  meta_description text,
  keywords text,
  location text,
  heading text not null,
  subheading text,
  content text,
  cta_text text default 'Get a Free Quote',
  cta_link text default '/contact',
  status text not null default 'Draft' check (status in ('Draft', 'Published')),
  faq jsonb default '[]'::jsonb,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Enable RLS on all tables
alter table public.services enable row level security;
alter table public.packages enable row level security;
alter table public.vehicles enable row level security;
alter table public.tariffs enable row level security;

-- Public read access (for the website frontend)
create policy "Public can read services" on public.services
  for select using (true);

create policy "Public can read packages" on public.packages
  for select using (true);

create policy "Public can read vehicles" on public.vehicles
  for select using (true);

create policy "Public can read tariffs" on public.tariffs
  for select using (true);

-- Authenticated users (admin) can do everything
create policy "Admin can insert services" on public.services
  for insert to authenticated with check (true);

create policy "Admin can update services" on public.services
  for update to authenticated using (true) with check (true);

create policy "Admin can delete services" on public.services
  for delete to authenticated using (true);

create policy "Admin can insert packages" on public.packages
  for insert to authenticated with check (true);

create policy "Admin can update packages" on public.packages
  for update to authenticated using (true) with check (true);

create policy "Admin can delete packages" on public.packages
  for delete to authenticated using (true);

create policy "Admin can insert vehicles" on public.vehicles
  for insert to authenticated with check (true);

create policy "Admin can update vehicles" on public.vehicles
  for update to authenticated using (true) with check (true);

create policy "Admin can delete vehicles" on public.vehicles
  for delete to authenticated using (true);

create policy "Admin can insert tariffs" on public.tariffs
  for insert to authenticated with check (true);

create policy "Admin can update tariffs" on public.tariffs
  for update to authenticated using (true) with check (true);

create policy "Admin can delete tariffs" on public.tariffs
  for delete to authenticated using (true);

-- ============================================
-- AUTO-UPDATE updated_at TRIGGER
-- ============================================
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_updated_at_services
  before update on public.services
  for each row execute function public.handle_updated_at();

create trigger set_updated_at_packages
  before update on public.packages
  for each row execute function public.handle_updated_at();

create trigger set_updated_at_vehicles
  before update on public.vehicles
  for each row execute function public.handle_updated_at();

create trigger set_updated_at_tariffs
  before update on public.tariffs
  for each row execute function public.handle_updated_at();

-- ============================================
-- SEED DATA (Optional - run after tables are created)
-- ============================================

-- Seed Services
insert into public.services (name, icon, status) values
  ('Corporate Tours', '🏢', 'Active'),
  ('Wedding Transport', '💒', 'Active'),
  ('Temple Pilgrimages', '🛕', 'Active'),
  ('College IV Trips', '🎓', 'Active'),
  ('Family Tours', '👨‍👩‍👧‍👦', 'Active');

-- Seed Packages
insert into public.packages (title, slug, duration, price, destinations, tag, "desc", details, itinerary) values
  ('Tamil Nadu Temple Tour', 'tamil-nadu-temple-tour', '5 Days', '12,500', 8, 'Pilgrimage', 'Madurai · Rameshwaram · Trichy · Thanjavur', 'Explore the architectural marvels of South India.', '[{"day":"Day 1","activity":"Arrival in Madurai, Meenakshi Amman Temple visit"},{"day":"Day 2","activity":"Drive to Rameshwaram, Agni Theertham & Ramanathaswamy Temple"},{"day":"Day 3","activity":"Dhanushkodi sightseeing & return to Madurai"},{"day":"Day 4","activity":"Trichy Srirangam Temple & Rockfort visit"},{"day":"Day 5","activity":"Thanjavur Brihadisvara Temple & departure"}]'),
  ('Ooty Hill Escape', 'ooty-hill-escape', '3 Days', '8,200', 5, 'Hill station', 'Tea gardens, Doddabetta peak & Coonoor heritage', 'Known as the Queen of Hill Stations, Ooty offers breathtaking views.', '[{"day":"Day 1","activity":"Botanical Garden, Ooty Lake & Rose Garden"},{"day":"Day 2","activity":"Coonoor Heritage Train Ride & Tea Factory"},{"day":"Day 3","activity":"Doddabetta Peak & Pykara Falls"}]'),
  ('Kodaikanal Getaway', 'kodaikanal-getaway', '3 Days', '7,800', 6, 'Hill station', 'Lake boating, pine forests & Coakers Walk', 'The Princess of Hill Stations, Kodaikanal is a mist-covered paradise.', '[{"day":"Day 1","activity":"Kodai Lake, Bryant Park & Coakers Walk"},{"day":"Day 2","activity":"Pine Forest, Guna Caves & Pillar Rocks"},{"day":"Day 3","activity":"Silver Cascade Falls & Departure"}]'),
  ('Pondicherry Weekend', 'pondicherry-weekend', '2 Days', '4,500', 4, 'Coastal', 'French quarter, Auroville & beach promenade', 'Experience the unique blend of French architecture and Indian culture.', '[{"day":"Day 1","activity":"Auroville, Matrimandir & Serenity Beach"},{"day":"Day 2","activity":"French Colony, Promenade Beach & Aurobindo Ashram"}]');

-- Seed Vehicles
insert into public.vehicles (name, slug, plate, capacity, status, description, features, specs) values
  ('30 Seater Bus', '30-seater-bus', 'TN-01-AB-1234', 30, 'Available', 'Our 30 Seater Bus is perfect for medium groups, family trips, and outings.', '["Push-back seats","LED lighting","Music system","Ample luggage space","First aid kit"]', '{"engine":"Heavy Duty Diesel","entertainment":"Music System","safety":"GPS Tracking + First Aid","comfort":"Pushback Seats"}'),
  ('35 Seater Bus', '35-seater-bus', 'TN-05-CD-5678', 35, 'Available', 'The 35 Seater Bus offers a balanced mix of agility and capacity.', '["Spacious cabin","Luggage rack","First aid","Reading lights","Comfortable seating"]', '{"engine":"Heavy Duty Diesel","entertainment":"Audio System","safety":"First Aid Kit","comfort":"Spacious Cabin"}'),
  ('40 Seater Bus', '40-seater-bus', 'TN-09-EF-9012', 40, 'Available', 'Travel in comfort with our 40-seater bus.', '["Reclining seats","Charging ports","Premium interiors","Air suspension","Ambient lighting"]', '{"engine":"Heavy Duty Diesel","entertainment":"Audio/Video","safety":"GPS + Fire Extinguisher","comfort":"Air Suspension"}'),
  ('44 Seater Bus', '44-seater-bus', 'TN-02-GH-3456', 44, 'Available', 'Designed for large groups, our 44 Seater Bus features panoramic windows.', '["Large windows","Onboard mic","GPS tracked","Spacious boot","Overhead racks"]', '{"engine":"Heavy Duty Diesel","entertainment":"PA System","safety":"Speed Governor + GPS","comfort":"Panoramic Windows"}'),
  ('50 Seater Bus', '50-seater-bus', 'TN-03-IJ-7890', 50, 'Available', 'The 50 Seater Bus is perfect for large events and college tours.', '["Max capacity","Push-back seats","Premium audio","Air suspension","Wide gangway"]', '{"engine":"Heavy Duty Diesel","entertainment":"Premium Audio","safety":"GPS Tracking","comfort":"Push-back Seats"}'),
  ('55 Seater Bus', '55-seater-bus', 'TN-04-KL-1234', 55, 'Available', 'Our largest vehicle, the 55 Seater Bus, accommodates huge groups.', '["Extra large capacity","Overhead racks","Ample luggage","GPS tracking","PA system"]', '{"engine":"Heavy Duty Diesel","entertainment":"PA System","safety":"Speed Governor","comfort":"Wide Seating"}');

-- Seed Tariffs
insert into public.tariffs (vehicle, ac, non_ac) values
  ('30 Seater Bus', '₹75 / km', '₹65 / km'),
  ('35 Seater Bus', '₹75 / km', '₹65 / km'),
  ('40 Seater Bus', '₹75 / km', '₹65 / km'),
  ('44 Seater Bus', '₹75 / km', '₹65 / km'),
  ('50 Seater Bus', '₹75 / km', '₹65 / km'),
  ('55 Seater Bus', '₹75 / km', '₹65 / km');
