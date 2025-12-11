# Bookkeeping Dashboard - Product Overview

## Summary
AI-powered bookkeeping dashboard for small business accounting. Connects to banks via Plaid, auto-categorizes expenses, and shows real-time financial health.

---

## Tech Stack

- **Frontend:** Next.js 14+ (App Router), TypeScript, Tailwind CSS
- **Charts:** Recharts
- **Database:** Supabase (PostgreSQL)
- **Auth:** Supabase Auth (Email + Google OAuth)
- **Integrations:** Plaid API (banking), Claude API (AI categorization)

---

## Design System

**Colors:** Blue primary (#3B82F6), light greys (#F3F4F6, #E5E7EB)
**Border Radius:** 12px cards, 8px buttons
**Mobile:** Collapsible side nav, stacked charts, 44px min touch targets

---

## Views

### 1. Dashboard (`/dashboard`)
**Components:**
- Stats cards: Cash Balance, Income, Expenses, Net Profit (monthly)
- Income vs Expenses chart (6-month trend)
- Top Categories pie chart
- Recent Transactions (last 10)
- Quick actions: Add Transaction, Sync Bank

### 2. Transactions (`/transactions`)
**Components:**
- Search & filters (date, category, amount, source)
- Transaction list (date, description, category, amount, actions)
- Add/Edit modal (date, amount, description, category, notes)

**Features:** View, search, add, edit, delete transactions. AI suggests categories.

### 3. Reports (`/reports`)
**Tabs:**
- Profit & Loss (income, expenses, net profit)
- Tax Summary (deductible expenses by category)
- Category Breakdown

**Features:** Date range selector, CSV export

### 4. Categories (`/categories`)
**Components:**
- Income/Expense category lists
- Add/Edit modal (name, type, tax-deductible flag)

**Pre-set Categories:** Office Supplies, Software, Travel, Meals, Marketing, Professional Services, Rent, Insurance, etc.

### 5. Settings (`/settings`)
**Sections:**
- Bank Accounts (connect/disconnect Plaid, manual sync)
- Profile (name, email, password)
- Business Info (name, EIN, fiscal year)
- Preferences (date/number format)
- Data Export/Delete

---

## Database Schema

```sql
-- users
id, email, created_at, settings (jsonb), business_name, business_ein

-- bank_accounts
id, user_id, plaid_access_token, plaid_item_id, account_name, 
account_type, current_balance, last_synced_at, is_active

-- transactions
id, user_id, bank_account_id, plaid_transaction_id, date, amount, 
description, category_id, is_manual, notes, created_at, deleted_at

-- categories
id, user_id, name, type (income/expense), is_tax_deductible, 
parent_category_id, is_system

-- categorization_rules
id, user_id, description_pattern, category_id, confidence_score, 
times_used, created_at
```

---

## User Flows

**First-Time User:**
1. Sign up → Email verification → Dashboard (empty state)
2. Connect bank via Settings → Plaid Link → Authenticate
3. Auto-sync last 30 days → AI categorizes transactions
4. Review/correct categories (AI learns from corrections)

**Returning User:**
1. Login → Dashboard with latest data
2. Auto-sync if last sync > 24 hours

**Manual Transaction:**
1. Click "Add Transaction" → Enter details
2. AI suggests category → User selects/corrects
3. Save → Dashboard updates

**AI Categorization:**
1. New transaction synced → Check categorization_rules
2. If match found (>80% confidence) → Auto-assign
3. If no match → Call Claude API with description + available categories
4. Assign suggested category
5. User corrects → Store new rule → Improve future accuracy

---

## MVP Features

**Auth:** Email/password + Google OAuth, Supabase Auth

**Plaid:** Connect banks, auto-sync daily, manual sync, display balances

**Transactions:** View/search/filter, add/edit/delete, manual entry

**AI Categorization:** 
- Auto-categorize on import via Claude API
- Pre-set categories (Income/Expense)
- Learn from user corrections
- Suggest categories for manual entries

**Dashboard:**
- Stats: Balance, Income, Expenses, Net Profit
- Charts: Income vs Expenses (6-month), Top Categories (pie)
- Recent transactions (10)

**Reports:**
- P&L Statement
- Tax Summary (deductible expenses)
- CSV export

**Categories:** Pre-set + custom, mark tax-deductible

---

## API Integration

**Plaid:**
- `/link/token/create` - Initialize
- `/item/public_token/exchange` - Get access token
- `/transactions/sync` - Sync transactions
- `/accounts/balance/get` - Get balances

**Claude API:**
```
Prompt: "Categorize this expense: [description]
Amount: [amount]
Categories: [list]
Return only the category name."
```

---

## File Structure

```
/app
  /dashboard/page.tsx
  /transactions/page.tsx
  /reports/page.tsx
  /categories/page.tsx
  /settings/page.tsx
  /api
    /plaid/*
    /transactions/categorize
    /reports/generate

/components
  /ui (shadcn)
  /dashboard (StatsCard, Charts, RecentTransactions)
  /transactions (List, Modal, Filters)
  /common (SideNav, Header)

/lib
  supabase.ts
  plaid.ts
  claude.ts

/types
  database.types.ts
```

---

## Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
PLAID_CLIENT_ID=
PLAID_SECRET=
PLAID_ENV=sandbox
ANTHROPIC_API_KEY=
```