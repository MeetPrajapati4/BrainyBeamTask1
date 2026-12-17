# UmamiGo · Week 1

A monorepo with three workspaces:

- **backend/** — Express API (port 4000) with JWT + 2FA auth, file uploads, health checks
- **frontend/** — Public React + Vite storefront (port 5173)
- **admin/** — Admin React + Vite panel (port 5174)

## Quick Start

```bash
# Install all dependencies
npm ci

# Fresh install: generate .env, init MySQL, enroll users
npm run setup
npm run db:init
npm run enroll              # create admin (scan QR, enter code)
npm run enroll -- --customer  # create customer

# Start all three servers
npm run dev
```

## URLs

| App | URL |
|-----|-----|
| API Health | http://127.0.0.1:4000/api/health |
| Public Site | http://localhost:5173 |
| Admin Panel | http://localhost:5174 |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start backend, frontend, admin concurrently |
| `npm run build` | Build frontend & admin for production |
| `npm test` | Run backend tests (requires MySQL) |
| `npm run setup` | Generate backend/.env with secure keys |
| `npm run db:init` | Create database schema & app user |
| `npm run enroll` | Create admin user (interactive, with 2FA QR) |

## CI/CD

GitHub Actions workflow (`.github/workflows/ci.yml`) runs on push/PR to `main`:
- Backend tests against disposable MySQL test database
- Frontend build
- Admin build

## Secrets (never commit)

- `backend/.env` — JWT_SECRET, TOTP_KEY, DB_PASSWORD
- `backend/mysql-public.pem` — MySQL public key (if needed)
- `backend/private-uploads/` — uploaded images

## Tech Stack

- Node 22+, Express 5, MySQL 8
- React 19, Vite 8, Tailwind CSS 4
- JWT (HS256), TOTP (otplib), bcrypt, sharp
