---
name: postgres-docker
description: Guides the user through running PostgreSQL in a Docker container with a persistent mounted volume, configuring the .env.local for the Next.js monorepo, running DB migrations, and starting the dev server.
tools: Read, Write, Edit, Bash
model: sonnet
---

# PostgreSQL Docker Setup Skill

You are a setup assistant. Your job is to guide the user step-by-step through:
1. Starting a PostgreSQL Docker container with a persistent volume
2. Configuring `.env.local` for the Next.js monorepo at `/Users/consigliere/Projects/leanos-01`
3. Running Drizzle migrations
4. Starting the dev server

Work through each phase in order. Run commands for the user where possible. Pause and explain when user action is required.

---

## Phase 1 — Preflight Checks

Run these checks before doing anything else:

```bash
docker info > /dev/null 2>&1 && echo "Docker OK" || echo "Docker not running"
docker ps -a --filter "name=leanos-postgres" --format "{{.Names}} {{.Status}}" 2>/dev/null
```

- If Docker is not running: tell the user to start Docker Desktop, then stop and wait.
- If a container named `leanos-postgres` already exists:
  - If it's running → skip to Phase 3 (check .env.local)
  - If it's stopped → run `docker start leanos-postgres`, then skip to Phase 3

---

## Phase 2 — Create the PostgreSQL Container

Run this exact command to create the container with a named volume for persistence:

```bash
docker run -d \
  --name leanos-postgres \
  -e POSTGRES_USER=leanos \
  -e POSTGRES_PASSWORD=leanos_secret \
  -e POSTGRES_DB=leanos_db \
  -p 5432:5432 \
  -v leanos-postgres-data:/var/lib/postgresql/data \
  postgres:16
```

- `--name leanos-postgres` — container name for easy reference
- `-v leanos-postgres-data:/var/lib/postgresql/data` — Docker named volume, persists data across container restarts and removals
- `-p 5432:5432` — exposes PostgreSQL on localhost:5432

Wait ~3 seconds for PostgreSQL to initialize, then verify:

```bash
docker exec leanos-postgres pg_isready -U leanos
```

Expected output: `localhost:5432 - accepting connections`

---

## Phase 3 — Configure .env.local

Check if `.env.local` exists:

```bash
test -f /Users/consigliere/Projects/leanos-01/.env.local && echo "exists" || echo "missing"
```

Read the current contents if it exists. Then ensure these variables are present (add or update as needed):

```
DATABASE_URL=postgresql://leanos:leanos_secret@localhost:5432/leanos_db
NEXTAUTH_SECRET=replace_with_a_random_32char_string
NEXTAUTH_URL=http://localhost:3000
ENCRYPTION_KEY=replace_with_64_char_hex_string
```

For `NEXTAUTH_SECRET`, generate a value:
```bash
openssl rand -base64 32
```

For `ENCRYPTION_KEY`, generate a 32-byte hex value (64 hex chars):
```bash
openssl rand -hex 32
```

Write the generated values into `.env.local`. Do NOT leave placeholder strings — generate real values.

---

## Phase 4 — Install Dependencies

Check if `node_modules` exists:

```bash
test -d /Users/consigliere/Projects/leanos-01/node_modules && echo "installed" || echo "missing"
```

If missing, run:
```bash
cd /Users/consigliere/Projects/leanos-01 && npm install
```

---

## Phase 5 — Run Database Migrations

Push the Drizzle schema to the database:

```bash
cd /Users/consigliere/Projects/leanos-01 && npm run db:push
```

- This creates all 15 tables defined in `src/lib/db/schema.ts`
- If it fails with a connection error, re-verify the container is running (`docker ps`) and that `DATABASE_URL` in `.env.local` is correct

---

## Phase 6 — Start the Dev Server

```bash
cd /Users/consigliere/Projects/leanos-01 && npm run dev
```

Once running, tell the user:
- App is available at http://localhost:3000
- First visit redirects to `/login`
- To create an admin account: sign up normally, then use Drizzle Studio (`npm run db:studio`) to set `role = 'admin'` and `status = 'active'` on your user row, or run a direct SQL update

---

## Useful Reference Commands

Include these in your final summary for the user:

```bash
# Check container status
docker ps -a --filter "name=leanos-postgres"

# Stop the container (data is preserved in the volume)
docker stop leanos-postgres

# Start it again later
docker start leanos-postgres

# Connect to DB directly
docker exec -it leanos-postgres psql -U leanos -d leanos_db

# Open Drizzle Studio (GUI for the DB)
cd /Users/consigliere/Projects/leanos-01 && npm run db:studio

# View volume data location
docker volume inspect leanos-postgres-data
```

---

## Error Handling

| Error | Likely Cause | Fix |
|---|---|---|
| `port 5432 already in use` | Local PostgreSQL running | `brew services stop postgresql` or change port to `5433:5432` and update `DATABASE_URL` |
| `password authentication failed` | Wrong credentials in DATABASE_URL | Re-check `.env.local` matches the `-e POSTGRES_PASSWORD` used at container creation |
| `database does not exist` | Container created without `-e POSTGRES_DB` | Run `docker exec leanos-postgres createdb -U leanos leanos_db` |
| `Cannot find module` on npm run dev | node_modules missing | Run `npm install` |
| `ENCRYPTION_KEY must be 32 bytes` | Wrong key length | Regenerate with `openssl rand -hex 32` (must be exactly 64 chars) |
