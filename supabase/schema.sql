-- ============================================================
-- Momentos de Sebastián — schema, RLS, realtime, storage
-- Run this whole file once in the Supabase SQL Editor
-- (Database → SQL Editor → New query → paste → Run).
-- ============================================================

-- ---------- TABLES ----------

create table if not exists public.memories (
  id            uuid primary key default gen_random_uuid(),
  position      smallint not null unique,        -- 1..6, fixed display order
  title         text not null,
  emoji         text not null,
  description   text not null,
  author        text,                            -- null allowed
  unlock_time   text,                             -- display-only, e.g. '15:00'
  is_special    boolean not null default false,
  bg_color      text not null,                    -- banner hex, e.g. '#fef9ee'
  revealed      boolean not null default false,
  image_path    text,                             -- object path in the memory-photos bucket
  revealed_at   timestamptz,
  created_at    timestamptz not null default now()
);

create table if not exists public.wishes (
  id            bigint generated always as identity primary key,
  name          text not null,
  message       text not null,
  emoji         text not null,
  created_at    timestamptz not null default now()
);

-- ---------- SEED: the 6 real memories, all start LOCKED ----------
-- (the prototype shows memories 1-2 as already revealed, but that was a
--  demo-only shortcut — production starts every memory locked)

insert into public.memories
  (position, title, emoji, description, author, unlock_time, is_special, bg_color, revealed)
values
  (1, 'La primera sonrisa', '😊',
   'El instante en que Sebastián cambió el mundo entero con su sonrisa.',
   'Mamá', null, false, '#fef9ee', false),
  (2, 'Sus primeros pasos', '👣',
   'Ocho meses de esfuerzo resumidos en un momento de pura magia.',
   'Papá', null, false, '#eff6ff', false),
  (3, 'El primer "mamá"', '💬',
   'La palabra más bonita del mundo, pronunciada por primera vez.',
   null, '15:00', false, '#f0fdf4', false),
  (4, 'La primera aventura', '🌟',
   'Un día lleno de descubrimientos y asombro infinito.',
   null, '16:30', false, '#fefce8', false),
  (5, 'El abrazo más largo', '🤗',
   'Ese abrazo que ninguno de los dos quería soltar jamás.',
   null, '18:00', false, '#fdf4ff', false),
  (6, 'La foto del momento', '📸',
   'El gran final de un día perfecto e irrepetible.',
   null, null, true, '#fff1f2', false)
on conflict (position) do nothing;

-- ---------- ROW LEVEL SECURITY ----------

alter table public.memories enable row level security;
alter table public.wishes   enable row level security;

-- Public (anon) read-only access. There are deliberately NO insert/update/
-- delete policies for anon/authenticated on either table — every write goes
-- through the service-role client inside a Next.js Server Action instead.

create policy "public read memories"
  on public.memories for select
  to anon, authenticated
  using (true);

create policy "public read wishes"
  on public.wishes for select
  to anon, authenticated
  using (true);

-- ---------- REALTIME ----------
-- Stream UPDATE on memories and INSERT on wishes to subscribed clients.

alter publication supabase_realtime add table public.memories;
alter publication supabase_realtime add table public.wishes;

-- ---------- STORAGE ----------
-- Bucket for organizer-uploaded memory photos. Public READ (so <img src>
-- works directly), but no public write policy — uploads only happen via
-- the service-role client, which bypasses storage RLS entirely.

insert into storage.buckets (id, name, public)
values ('memory-photos', 'memory-photos', true)
on conflict (id) do nothing;

create policy "public read memory photos"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'memory-photos');
