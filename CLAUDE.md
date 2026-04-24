# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start dev server (http://localhost:3000)
npm run build        # Production build
npm run lint         # ESLint
npm run db:generate  # Generate Drizzle migrations from schema
npm run db:migrate   # Run migrations
npm run db:push      # Push schema directly (dev shortcut) — only for dev, use generate/migrate for prod
npm run db:studio    # Open Drizzle Studio (interactive DB inspector at http://local.drizzle.studio)
```

## Tech Stack

- **Next.js 16** (App Router) + React 19 + TypeScript
- **NextAuth v5 beta 30** — JWT strategy, Credentials provider
- **Drizzle ORM** + PostgreSQL (via `postgres` driver)
- **Tailwind CSS v4** + shadcn/ui + lucide-react icons
- **Sonner** for toast notifications
- **Stripe** for payments (SDK, test/live keys in encrypted DB settings)
- **Nodemailer** for email delivery (SMTP config stored encrypted in DB)

## Architecture Overview

LeanOS is a SaaS platform for selling digital products/courses. The core flow is: **Signup/Login → Dashboard (with sidebar nav) → Browse Products → Checkout (Stripe) → Purchases**.

### Route Structure (`src/app/`)

```
(auth)/              Public auth routes — login, signup, email verification, password reset
(dashboard)/         Protected user routes — dashboard, purchases, profile (sidebar layout)
(admin)/             Protected admin routes — users, products, transactions, email config, etc.
api/                 API endpoints for auth, users, products, transactions, stripe webhooks
waitlist/            Public waitlist signup
products/            Public product listing (unprotected)
buy/                 Public checkout page (unprotected)
```

**Route Protection:** Middleware (`src/middleware.ts`) delegates to NextAuth's `authorized` callback (`src/lib/auth.ts`). Admin routes check `user.role === "admin"`. Dashboard routes require `active` user status.

### Auth System

**NextAuth Configuration:** `src/lib/auth.ts`
- Credentials provider (email + password)
- JWT + Session strategy
- JWT callback handles cosmetic field updates; session invalidation via `sessionVersion`

**Session Flow:**
1. User logs in → JWT created with `id`, `role`, `firstName`, `lastName`, `profilePictureUrl`, `sessionVersion`
2. Client calls `useSession().update(cosmetic_fields)` → JWT callback triggered with `trigger === "update"` 
   - Safe to update: `firstName`, `lastName`, `profilePictureUrl`
   - Unsafe: Never update `role`, `sessionVersion` from client
3. After sensitive changes (role grant, password change, ban), increment user's `sessionVersion` in DB → forces refresh of all client sessions
4. **Critical:** JWT callback runs in middleware/edge runtime — **do NOT query DB** or it will hang

**User Status:**
- `inactive` → email not verified, login blocked
- `active` → verified, can login
- `suspendedUntil` → if timestamp is future, login blocked (temporary ban)

### Database

**Schema:** `src/lib/db/schema.ts` — Users, Products, Purchases, Transactions, EmailLogs, etc.

**Connection:** `src/lib/db/index.ts` — Drizzle client exporting `db` singleton

**Important Patterns:**
- Prices/amounts stored as integers in **cents** (not dollars)
- Timestamps in ISO format via `.defaultNow()`
- Relations defined via `relations()` for eager loading (e.g., `users.purchases`)
- SMTP and Stripe credentials stored encrypted using `src/lib/encryption.ts`

**Migrations:** Use `npm run db:generate` (schema changes) + `npm run db:migrate` in prod. In dev, `npm run db:push` is a shortcut but loses migration history.

### Component Organization (`src/components/`)

```
ui/              shadcn/ui components (buttons, forms, dialogs, etc.)
shared/          Reusable components across pages (Navbar, Sidebar, etc.)
admin/           Admin-only components (forms, tables, dashboards)
auth/            Auth page components (login forms, signup, verification, etc.)
dashboard/       Dashboard-specific components
users/           User profile, account settings, user list, etc.
products/        Product display, product cards, listings
checkout/        Cart, checkout form, payment flow
waitlist/        Waitlist signup form
```

### Key Components & APIs

**Authentication APIs:**
- `POST /api/auth/signup` — Register new user (sends verification email)
- `POST /api/auth/login` — Sign in (handled by NextAuth)
- `POST /api/auth/verify-email` — Confirm email verification code
- `POST /api/auth/resend-verification` — Resend verification email
- `POST /api/auth/forgot-password` — Initiate password reset
- `POST /api/auth/reset-password` — Complete password reset

**User APIs:**
- `GET /api/users/profile` — Current user info
- `PATCH /api/users/profile` — Update profile (firstName, lastName, profilePictureUrl)

**Admin APIs:**
- `GET /api/admin/users` — List all users (paginated)
- `PATCH /api/admin/users/[id]` — Change user role/status
- `GET /api/admin/products` — List products
- `POST /api/admin/products` — Create product
- `PATCH /api/admin/email-config` — Set SMTP credentials
- `POST /api/admin/test-emails` — Send test email

**Product/Checkout:**
- `GET /api/products` — List active products
- `POST /api/checkout` — Create Stripe session or process direct purchase
- `GET /api/purchases` — User's purchase history

**Stripe Webhooks:**
- `POST /api/webhooks/stripe` — Payment confirmation (creates transactions/purchases)

### Email System

**Configuration:**
- Admin panel at `/admin/email-config` — Set SMTP credentials (stored encrypted)
- `src/lib/email.ts` — Email sending utility

**Templates:**
- Email templates managed in admin at `/admin/email-templates`
- Verification, password reset, confirmation emails auto-sent on signup/password-reset

**Logging:**
- All sent/failed emails logged to `email_logs` table
- View logs at `/admin/email-logs`

### Patterns & Conventions

**Component Types:**
- Server components by default (fetch data directly from DB)
- Client components (`"use client"`) only for interactive state (forms, dialogs, client-side filtering)

**API Route Guards:**
```typescript
const session = await auth();
if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
```

**Admin Route Guards:**
```typescript
if (session.user.role !== "admin") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
```

**Form Validation:**
- Letters-only regex for names: `/^[a-zA-Z]+$/`
- Email validation via standard email pattern
- Zod for runtime validation on forms and API inputs

**Toast Notifications:**
- `toast.success(msg)` / `toast.error(msg)` via Sonner
- Show on form submission, payment completion, profile updates

**File Uploads:**
- Avatars saved to `public/uploads/avatars/`
- Old file deleted when replaced
- Return URL like `/uploads/avatars/{filename}`

### Environment Variables

Only three required in `.env.local`:
- `DATABASE_URL` — PostgreSQL connection string
- `NEXTAUTH_SECRET` — Random string for JWT signing (generate via `openssl rand -base64 32`)
- `NEXTAUTH_URL` — Origin URL (e.g., `http://localhost:3000` in dev, `https://yourdomain.com` in prod)

SMTP and Stripe keys are **not** in env — they're stored encrypted in the database and configured via admin panel (`/admin/email-config`, `/admin/stripe`).

### Deployment

Automated via GitHub Actions (`.github/workflows/deploy.yml`):
- Triggers on push to `main`
- Pulls latest code, installs deps, builds, restarts PM2 process on Hetzner VPS
- Secrets: `SERVER_HOST`, `SERVER_USER`, `SERVER_SSH_KEY`

### Common Tasks

**Add a new user field:**
1. Update schema in `src/lib/db/schema.ts`
2. Run `npm run db:generate` (creates migration)
3. Run `npm run db:push` (or `npm run db:migrate` in prod)
4. Update `src/types/next-auth.d.ts` if it affects JWT/session
5. Update profile form/API if user-editable

**Send a custom email:**
```typescript
import { sendEmail } from "@/lib/email";
await sendEmail(userEmail, "Subject", "<p>HTML body</p>");
```

**Query users with their purchases:**
```typescript
const user = await db.query.users.findFirst({
  where: eq(users.id, userId),
  with: { purchases: true }, // or { purchases: { with: { product: true } } }
});
```

**Check if user has purchased a product:**
```typescript
const purchase = await db.query.purchases.findFirst({
  where: and(eq(purchases.userId, userId), eq(purchases.productId, productId)),
});
return !!purchase;
```

**Force re-authenticate all sessions (e.g., after role change):**
```typescript
await db.update(users).set({ sessionVersion: sql`${users.sessionVersion} + 1` }).where(eq(users.id, userId));
```
