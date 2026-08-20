-- Luron / Don Lonur — Supabase schema
-- Paste this whole file into the Supabase SQL editor (Project > SQL Editor > New query) and run it.

-- ============================================================
-- ROOMS
-- ============================================================
create table if not exists rooms (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  tagline text,
  price_per_night integer not null,      -- KES, whole shillings
  currency text not null default 'KES',
  capacity integer not null,
  beds text,
  size_sqm integer,
  bathroom text,
  outdoor text,
  beach_proximity text,
  breakfast text,
  amenities text[] not null default '{}',
  description text[] not null default '{}',
  images jsonb not null default '[]',    -- [{src, alt, width, height}]
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================================
-- BOOKINGS
-- ============================================================
create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references rooms(id) on delete restrict,
  guest_name text not null,
  guest_email text not null,
  guest_phone text,
  check_in date not null,
  check_out date not null,
  nights integer not null,
  nightly_rate integer not null,          -- snapshot of price at booking time, KES
  total_price integer not null,           -- server-calculated, never trust client
  status text not null default 'pending', -- pending | confirmed | cancelled
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint valid_dates check (check_out > check_in),
  constraint valid_status check (status in ('pending', 'confirmed', 'cancelled'))
);

create index if not exists idx_bookings_room_dates on bookings (room_id, check_in, check_out) where status <> 'cancelled';

-- ============================================================
-- ADMINS
-- Whitelist of emails allowed into /admin. Checked server-side against
-- the authenticated Auth0 identity — this table does NOT do auth itself.
-- ============================================================
create table if not exists admins (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamptz not null default now()
);

-- ============================================================
-- SECURITY EVENT LOG
-- Cheap audit trail: failed admin logins, booking status changes, room edits
-- ============================================================
create table if not exists security_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null,     -- e.g. 'admin_login_failed', 'booking_confirmed', 'room_updated'
  actor_email text,
  ip_address text,
  detail jsonb,
  created_at timestamptz not null default now()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- The app's browser code uses the ANON key and only ever inserts a booking.
-- Everything else (reading rooms for the booking form, admin actions) goes
-- through server functions using the SERVICE ROLE key, which bypasses RLS
-- entirely — so these policies are the real perimeter for the anon key.
-- ============================================================
alter table rooms enable row level security;
alter table bookings enable row level security;
alter table admins enable row level security;
alter table security_events enable row level security;

-- Public (anon key) can read active rooms — needed for the booking widget.
create policy "public can read active rooms"
  on rooms for select
  using (is_active = true);

-- Public (anon key) can create a booking — but only insert, never read/update/delete.
-- This still relies on the server function setting nightly_rate/total_price, since
-- a booking is validated server-side before this insert ever runs.
create policy "public can insert bookings"
  on bookings for insert
  with check (status = 'pending');

-- No public select/update/delete policies on bookings, admins, or security_events —
-- meaning the anon key cannot read booking data, guest emails/phones, or admin
-- emails at all. Only the service role key (server-side only) can.

-- ============================================================
-- SEED DATA — mirrors the placeholder rooms already in src/lib/rooms.ts
-- Edit prices/copy here to match what you actually want live.
-- ============================================================
insert into rooms (slug, name, tagline, price_per_night, capacity, beds, size_sqm, bathroom, outdoor, beach_proximity, breakfast, amenities, description)
values
  ('coral-suite', 'Coral Suite', 'Carved wood, white linen, long slow mornings', 11500, 2, '1 king bed', 34, 'En-suite with rain shower', 'Private balcony with garden outlook', 'A short walk to the shoreline', 'Breakfast available',
   array['Air conditioning','Ceiling fan','Wi-Fi','Smart TV','Mosquito screens','Safe','Daily housekeeping'],
   array['The Coral Suite catches the first light of the day. Louvred doors open onto a balcony where the palms move before you do.','Cool plaster walls, a carved headboard and linen that smells of sun — this is the room for guests who want the coast to arrive slowly.']),
  ('baharini-suite', 'Baharini Suite', 'High ceilings, canopy bed, garden-side calm', 14800, 3, '1 king bed + 1 day bed', 46, 'En-suite with twin basins and bathtub', 'Shaded veranda', 'A short walk to the shoreline', 'Breakfast available',
   array['Air conditioning','Wi-Fi','Smart TV','Bathtub','Sitting area','Mini fridge','Work desk'],
   array['Baharini is the largest of the coastal rooms — a tall, quiet volume with a canopy bed and a veranda that stays cool all afternoon.','The bathroom faces greenery, so the light stays soft even at midday.']),
  ('family-garden-room', 'Family Garden Room', 'Shutters, blue linen, doors onto the garden', 16200, 4, '3 single beds + 1 sofa bed', 42, 'En-suite with walk-in shower', 'Direct access to the courtyard garden', 'A short walk to the shoreline', 'Breakfast available',
   array['Air conditioning','Wi-Fi','Smart TV','Family-friendly layout','Extra bedding on request','Garden access'],
   array['Built for travelling families: shutters that block the heat, room to spread out, and doors that open straight onto the bougainvillea.','Children can be children here without anyone reminding them where they are.']),
  ('rooftop-studio', 'Rooftop Studio', 'Ocean horizon, high light, a terrace of your own', 18900, 2, '1 queen bed', 38, 'En-suite with walk-in shower', 'Private rooftop terrace with daybed', 'A short walk to the shoreline', 'Breakfast available',
   array['Air conditioning','Wi-Fi','Smart TV','Kitchenette','Private terrace','Sea outlook'],
   array['The top of the house. Windows on two sides, the horizon in front of you, and a terrace where the evening breeze does all the work.','Best for couples and long stays.'])
on conflict (slug) do nothing;

-- Add your own admin email(s) here — this is the whitelist checked after Auth0 login.
-- insert into admins (email) values ('you@example.com');
