# LIFE OS

Premium personal productivity platform built with Next.js, TypeScript, Tailwind, Supabase, PostgreSQL, Framer Motion and Recharts.

## Setup

1. Create a Supabase project.
2. Run `supabase/migrations/001_initial_schema.sql` in Supabase SQL Editor.
3. Copy `.env.example` to `.env.local`.
4. Add your Supabase URL and anon key.
5. Install dependencies:

```bash
npm install
npm run dev
```

## Important

Supabase Authentication Email confirmation may require configuration in Supabase Dashboard.

The database is protected with Row Level Security. Data belongs to the authenticated user.

## Included

- Authentication
- Dashboard
- Habit tracking and completion matrix
- Supabase PostgreSQL persistence
- Analytics charts
- Goals CRUD
- Projects CRUD
- Daily Journal
- RLS policies
- Responsive dark UI
