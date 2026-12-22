# Praphulla Kumar — Construction Management System

A responsive construction business management frontend for Praphulla Kumar, built with Next.js App Router, TypeScript, Tailwind CSS, and Lucide icons.

## Getting started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to inspect the dashboard and module pages.

## Available scripts

```bash
npm run lint
npm run build
npm start
```

## Frontend foundation

- The shared application shell includes responsive navigation, financial-year selection, and profile and notification placeholders.
- The dashboard and nine business modules are available from the sidebar.
- Dashboard project and transaction examples are explicitly illustrative. Balance and summary values are placeholders; no financial calculations or ledger are implemented.
- The financial-year selector uses the Indian 1 April–31 March convention and starts at FY 2026–27.
- Accounts, projects, staff and labour, inventory, bills and invoices, office expenses, household, reports, and settings are frontend-only module landing pages.
- Supabase browser/server clients and cookie-refresh proxy are prepared, but the UI does not yet read or write Supabase data.

Owner login, route protection, database schemas, RLS policies, and accounting workflows are not implemented yet. See [the proposed database architecture](./docs/database-architecture.md) before designing migrations.
