# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

AI-powered bookkeeping dashboard for small businesses built with Next.js 14 App Router, TypeScript, Supabase (PostgreSQL), and Tailwind CSS. Integrates with Plaid API for bank transactions and Claude API for AI-powered expense categorization.

## Development Commands

```bash
# Development server (runs on http://localhost:3000)
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## Environment Setup

Required environment variables (see `.env.example`):
- `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anonymous key
- Additional variables in `.env.local` for Plaid and Anthropic API keys (not in version control)

The app gracefully handles missing Supabase configuration - check `src/lib/supabase.ts:isSupabaseConfigured()`.

## Architecture

### App Router Structure

- **`/` (page.tsx)** - Redirects to `/dashboard`
- **`/dashboard`** - Main stats, charts, recent transactions
- **`/transactions`** - View/search/filter/edit transactions
- **`/reports`** - P&L, tax summary, category breakdown
- **`/categories`** - Manage income/expense categories
- **`/settings`** - Bank accounts, profile, business info
- **`/login`, `/signup`** - Authentication pages

### API Routes Pattern

All API routes follow Next.js App Router conventions in `src/app/api/`:

```
/api/transactions         - GET (list), POST (create)
/api/transactions/[id]    - PUT (update), DELETE
/api/dashboard/stats      - GET dashboard statistics
/api/dashboard/charts     - GET chart data
/api/categories           - GET (list), POST (create)
/api/categories/[id]      - PUT, DELETE
/api/bank-accounts        - GET (list), POST (create)
/api/bank-accounts/[id]   - PUT, DELETE
/api/plaid/*              - Plaid integration endpoints
/api/auth/*               - Auth-related operations
```

### Database Schema

Supabase PostgreSQL schema in `supabase/schema.sql`:

**Tables:**
- `profiles` - User profile data (1:1 with auth.users)
- `categories` - Income/expense categories (has default seeded categories)
- `bank_accounts` - Connected bank accounts (Plaid integration)
- `transactions` - Financial transactions (manual or synced from Plaid)

**Key Features:**
- Row Level Security (RLS) enabled on all tables
- Auto-create profile on user signup via trigger (`handle_new_user()`)
- Auto-seed default categories via trigger (`seed_default_categories()`)
- Soft deletes on transactions using `deleted_at` column

### State Management

Uses React Context API for global state:

- **`AuthContext`** (`src/contexts/AuthContext.tsx`) - User auth, profile, session management. Provides `useAuth()` hook.
- **`ToastContext`** (`src/contexts/ToastContext.tsx`) - Toast notifications

### Custom Hooks

All hooks in `src/hooks/`:

- **`useTransactions`** - Fetch/create/update/delete transactions with filtering
- **`useCategories`** - Manage categories
- **`useDashboard`** - Dashboard stats and charts
- **`useProfile`** - User profile management

These hooks handle API calls and local state updates. They accept filter options and return loading/error states.

### Component Organization

```
src/components/
  ui/              - Reusable UI primitives (Button, Card, Modal, Input, Select, Badge)
  common/          - Shared layout components (DashboardLayout, SideNav, Header)
  dashboard/       - Dashboard-specific (StatsCard, IncomeExpenseChart, CategoryChart, RecentTransactions)
  transactions/    - Transaction views (TransactionList, TransactionModal, TransactionFilters)
  reports/         - Report views (ProfitLossReport, TaxSummary, CategoryBreakdown)
  categories/      - Category management (CategoryList, CategoryModal)
  settings/        - Settings sections (SettingsSection)
```

Each feature folder typically has an `index.ts` for clean exports.

### Type System

**Main types** in `src/types/index.ts`:
- `Transaction`, `Category`, `BankAccount`, `User`
- `Stats`, `ChartDataPoint`, `CategoryBreakdown`

**Database types** in `src/types/database.ts` (Supabase-generated types)

### Supabase Client Patterns

**Client-side:** Use `createClientSupabase()` from `src/lib/supabase.ts`
- This uses `@supabase/ssr` browser client for proper cookie-based auth

**Server-side:** Use `createServerClient()` from `src/lib/supabase-server.ts`
- For API routes and server components
- Properly handles cookies in server context

**Important:** Always check `isSupabaseConfigured()` before using supabase client - the app has fallback mode with mock data.

### Authentication Flow

1. User signs up → `auth.users` record created
2. Trigger creates `profiles` record with user data
3. Trigger seeds default categories for new user
4. `AuthContext` manages session state
5. Protected routes check `user` from `useAuth()`

Google OAuth is configured with redirect to `/dashboard`.

### Plaid Integration

Setup in `src/lib/plaid.ts`. Key endpoints:
- `/api/plaid/create-link-token` - Initialize Plaid Link
- `/api/plaid/exchange-token` - Exchange public token for access token
- Bank sync and transaction imports (planned)

### Mock Data

`src/lib/mockData.ts` provides fallback data when Supabase is not configured. Used for development and testing UI without backend.

## Design System

- **Colors:** Blue primary (`#3B82F6`), green for income, red for expenses
- **Border Radius:** 12px for cards, 8px for buttons
- **Spacing:** Tailwind default scale
- **Charts:** Recharts library for all visualizations
- **Icons:** Lucide React

## Key Development Patterns

### API Route Structure

```typescript
// GET /api/resource
export async function GET(request: Request) {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  // Query with RLS automatically filtering by user
  const { data, error } = await supabase.from('table').select('*');
  return Response.json({ data });
}
```

### Custom Hook Pattern

```typescript
export function useResource(options = {}) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    // Fetch logic
  }, [options]);

  useEffect(() => { fetchData(); }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}
```

### Component with Context

```typescript
'use client';
import { useAuth } from '@/contexts/AuthContext';

export function Component() {
  const { user, profile, loading } = useAuth();
  if (loading) return <LoadingState />;
  if (!user) return <LoginPrompt />;
  // Render component
}
```

## Path Aliases

TypeScript configured with `@/*` alias mapping to `./src/*`:

```typescript
import { Transaction } from '@/types/index';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
```


## Database Migrations

Located in `supabase/migrations/`. The base schema is in `supabase/schema.sql`. Run migrations through Supabase dashboard SQL editor or CLI.