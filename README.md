## Family Calendar

Shared family calendar for events and meals, built with **Next.js (App Router)**, **Tailwind CSS**, **Supabase**, and **uv** for Python-based tooling.

### 1. Prerequisites

- **Node.js** (LTS) and **npm**
- **Python 3.10+**
- **uv** (Python package/dependency manager) — install from `https://docs.astral.sh/uv`
- A **Supabase project** with:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 2. Install JavaScript dependencies

```bash
cd family-calendar
npm install
```

### 3. Configure Supabase

1. In Supabase, create a **table** called `calendar_items`:

```sql
create table public.calendar_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  title text not null,
  date date not null,
  time text,
  type text not null check (type in ('event', 'meal')),
  notes text,
  inserted_at timestamptz default timezone('utc'::text, now())
);

alter table public.calendar_items enable row level security;

create policy "Users manage their own items"
on public.calendar_items
for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
```

2. Enable **email/password** auth in Supabase.

3. Copy your project settings into `.env.local` (create from the example):

```bash
cp .env.local.example .env.local
```

Set:

- `NEXT_PUBLIC_SUPABASE_URL=...`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY=...`

For the Python seed script (optional but recommended when using uv), create a `.env` file at the project root with:

- `SUPABASE_URL=...` (same as above, but without `/project` paths)
- `SUPABASE_SERVICE_ROLE_KEY=...` (service role key from Supabase — **keep this secret**)

### 4. Run the dev server

```bash
npm run dev
```

Then open `http://localhost:3000`.

- `/` — landing page
- `/signup` — create an account
- `/login` — sign in
- `/calendar` — authenticated family calendar view

### 5. Tailwind CSS

Tailwind is wired via `tailwind.config.js`, `postcss.config.mjs`, and `app/globals.css`. Use the existing utility classes and components (`card`, `btn-primary`, `btn-ghost`) as building blocks for new UI.

### 6. Supabase integration

- `lib/supabase/client.ts` — browser Supabase client
- `lib/supabase/server.ts` — server-side Supabase client wired to Next.js cookies
- `app/(auth)/*` — login and signup screens
- `app/(protected)/layout.tsx` — guards protected routes and provides a sign-out action
- `app/(protected)/calendar/page.tsx` — reads `calendar_items` for the current user and shows:
  - **Today** section
  - **Upcoming** section

### 7. Using uv for tooling

This repo includes a minimal **Python tooling** setup managed by uv:

- `pyproject.toml` — uv project configuration
- `tools/seed_demo_data.py` — script to seed demo `calendar_items` via Supabase REST API

Install dependencies with uv:

```bash
uv sync
```

Then seed demo data:

```bash
uv run seed-demo-data
```

This will insert a few sample events and meals into your `calendar_items` table so you can immediately see data in `/calendar`.

### 8. Next steps / customization ideas

- Add support for **multiple family members** with color-coded events.
- Add a **meals-only** view and shopping list.
- Add **weekly/monthly** calendar grids instead of a simple list.

