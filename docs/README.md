# St. Mary's University website (smru.edu.in)

The public website of St. Mary's University (St. Mary's Rehabilitation University), Hyderabad. Next.js 15, React 19,
TypeScript and Tailwind, exported as static files.

**Merging into `main` publishes the live website** in about 11 minutes, once every check has passed.

## Run it

Needs Node 20 or newer.

```bash
npm ci
npm run dev        # http://localhost:4000
npm run check      # before every commit: rules, types, tests, lint
npm run verify     # before every push: check + build + audits of the built pages
npm run serve:out  # look at the built site, http://127.0.0.1:4173
```

## Where things are

| Folder | What it holds |
|---|---|
| `app/` | One folder per web address |
| `src/views/`, `src/components/` | What the pages show |
| `src/data/`, `src/lib/` | Facts (courses, fees, leaders), search-engine data, shared rules |
| `public/` | Files served as they are: pictures, PDFs, campus 360, partner pages |
| `tests/`, `scripts/` | Automatic checks and publishing |
| `docs/` | Plans, history (`seo/changelog.md`), publishing (`deploy-ftp.md`) |

## Passwords and keys

None are in this repository, and it is public: never add one. The publishing login is in GitHub under Settings →
Environments → `production`.

## Before changing anything

Read [`PROJECT.md`](../PROJECT.md), the project handbook: structure, rules, where each fact lives, and the steps for
every change.
