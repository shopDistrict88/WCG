# Backend Migration - Mock Data Removed

All mock data has been replaced with real Supabase backend integration.

## Setup

1. Ensure `.env` has:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_anon_key
   ```

2. Run SQL migrations in order (Supabase SQL Editor):
   - `schema.sql`
   - `schema-expansion.sql` (if exists)
   - `schema-operations-core.sql`
   - `schema-extended.sql` (workflows, drops, channels, analytics tables)

3. Run seed for initial auth user:
   - `seed-devin-wilson.sql` (or your seed file)

## Data Sources

| Area | Source | Notes |
|------|--------|-------|
| Users, Brands, Projects, Tasks, Campaigns, Ideas, Wiki, Assets, Photoshoots | Supabase (DataContext) | `schema.sql` |
| Clients, Orders, Invoices, Service Templates | Supabase (OperationsContext) | `schema-operations-core.sql` |
| Workflows, Product Drops | Supabase (ExtendedContext) | `schema-extended.sql` |
| Messages, Notifications | Empty / localStorage | Tables exist in `schema-extended.sql` for future use |

## Demo Credentials

Demo account quick-fill buttons have been removed from the login page. Use credentials from your Supabase `auth_credentials` seed (e.g. `support@wilsoncollectivegroup.com` from `seed-devin-wilson.sql`).
