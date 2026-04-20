# Surya Teja Portfolio

## Backend storage

The backend now uses Supabase instead of MongoDB for the `/api/status` endpoints.

### Required environment variables

Set these in `backend/.env`:

```env
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SUPABASE_TABLE=status_checks
```

The backend now allows requests from any origin, which is suitable for deployment when you do not need credentialed browser requests.

### Supabase table

Create a table named `status_checks` with these columns:

```sql
create table if not exists public.status_checks (
	id text primary key,
	client_name text not null,
	timestamp timestamptz not null default now()
);
```

If Row Level Security is enabled, use the service role key from the backend or add policies that allow the backend to insert and read rows.

## Deploy to Vercel (Frontend + FastAPI)

This repository is configured for a single Vercel project:

- Frontend static build from `frontend/`
- FastAPI backend as serverless function at `/api/*` via `api/index.py`

### Steps

1. Push this repository to GitHub.
2. In Vercel, click **Add New Project** and import this repo.
3. Keep the root directory as repository root (do not change to `frontend`).
4. In project settings, add these environment variables:

```env
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SUPABASE_TABLE=status_checks
```

5. Deploy.

### Notes

- Vercel config is in `vercel.json`.
- API routes will be available at `/api/*` (for example `/api/status`).
- SPA routes are redirected to `index.html` so React Router paths load correctly.
