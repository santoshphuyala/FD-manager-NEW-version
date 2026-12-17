# FD Manager — Python FastAPI Backend

Optional FastAPI + SQLite backend for FD Manager. It serves the generated single-file `../index.html` over HTTP and stores all deposits, settings/auxiliary collections (`kv`), audit entries, and attachments in a local SQLite database (WAL mode, ACID transactions).

The standalone `index.html` file on disk remains **strictly offline** (`connect-src 'none'`, zero network calls) for `file://`, Android APK, and Tauri desktop usage. When served by FastAPI (`GET /`), FastAPI rewrites `connect-src 'none'` to `connect-src 'self'` and injects `<meta name="fd-api-base" content="/api">` without modifying the inlined `<script>` or its CSP SHA-256 hash.

## Setup

Requires Python 3.11+ (3.11–3.13 recommended).

```bash
python3 -m venv backend/.venv
backend/.venv/bin/pip install -r backend/requirements-dev.txt
```

## Run

From the repository root (after `npm run build` if `index.html` is not already present):

```bash
backend/.venv/bin/uvicorn app.main:app --app-dir backend --host 0.0.0.0 --port 8080
```

- **App UI:** `http://localhost:8080/`
- **Interactive API docs (Swagger UI):** `http://localhost:8080/docs`
- **OpenAPI schema:** `http://localhost:8080/openapi.json`
- **Health check:** `http://localhost:8080/api/health`

## Configuration

Copy `backend/.env.example` to `backend/.env` or export environment variables directly:

| Variable | Default | Purpose |
| --- | --- | --- |
| `FD_HOST` | `0.0.0.0` | Bind address |
| `FD_PORT` | `8080` | Bind port |
| `FD_DB_PATH` | `backend/data/fd_manager.db` | SQLite database file path (relative to repo root or absolute) |
| `FD_MAX_BODY_MB` | `35` | Maximum HTTP request payload size in MiB (1–100) |
| `FD_API_TOKEN` | *(empty)* | Optional Bearer / `X-API-Key` token protecting all `/api/*` endpoints except `/api/health` |
| `FD_CORS_ORIGINS` | *(empty)* | Optional comma-separated allowed CORS origins (not needed when serving `/` same-origin) |
| `FD_DENY_FRAME` | `0` | Set to `1` to add `X-Frame-Options: DENY` on `/` (leave `0` when embedding inside an iframe preview) |

## API Endpoints

| Group | Method & Path | Description |
| --- | --- | --- |
| Health | `GET /api/health` | Service status, version, auth requirement, and table row counts |
| Deposits | `GET /api/deposits` | List deposits (optional `?status=`, `?bank=`, `?holder=`, `?q=`) |
| | `GET /api/deposits/summary` | Portfolio totals, principal-weighted average rate, by-bank/by-holder breakdowns |
| | `GET /api/deposits/{id}` | Fetch one deposit |
| | `POST /api/deposits` / `PUT /api/deposits/{id}` | Create or update a deposit |
| | `POST /api/deposits/bulk` | Bulk upsert deposits in one transaction |
| | `POST /api/deposits/bulk-delete` | Bulk delete deposits by `ids` |
| | `DELETE /api/deposits/{id}` / `DELETE /api/deposits` | Delete one or all deposits |
| Key-Value | `GET /api/kv` | List all KV entries (`prefs`, `brand`, `taxRates`, `calcScenarios`, `receipts`, `loans`, etc.) |
| | `GET /api/kv/{key}` / `PUT /api/kv/{key}` / `DELETE /api/kv/{key}` | Read, upsert, or delete one KV key |
| | `DELETE /api/kv` | Clear all KV keys |
| Audit | `GET /api/audit` | List audit log entries (optional `?limit=`) |
| | `POST /api/audit` / `DELETE /api/audit` | Append an entry or clear the audit log |
| Attachments | `GET /api/attachments` / `GET /api/attachments/{id}` | List or fetch attachments |
| | `POST /api/attachments` / `PUT /api/attachments/{id}` | Upsert an attachment (rejects SVG/HTML/JS data URIs, 32 MiB cap) |
| | `DELETE /api/attachments/{id}` / `DELETE /api/attachments` | Delete one or all attachments |
| Atomic Store | `GET /api/store/bootstrap` | Single-round-trip startup payload (`deposits`, `kv` map, last 50 `audit` entries; excludes binary attachments) |
| | `POST /api/store/commit` | Apply a batch of `Store.commit(ops)` operations inside one SQLite `BEGIN IMMEDIATE` transaction |
| | `GET /api/store/snapshot` | Export raw `{ v, updatedAt, deposits, kv, audit, attachments }` snapshot |
| Backup | `GET /api/backup` | Export v3 JSON backup (excludes PIN keys `pinEnabled`, `pinHash`, `pinSalt`, `pinLen`, `pinAuth`) |
| | `POST /api/backup/restore` | Atomically `merge` or `replace` a v2/v3 backup without touching PIN keys |

## Tests

```bash
backend/.venv/bin/pytest backend/tests
```

## Security Notes

- **PIN lock vs API auth:** The frontend PIN remains a browser screen lock, not database encryption. When exposing FastAPI beyond localhost, set `FD_API_TOKEN`, terminate TLS with a reverse proxy (e.g. Nginx/Caddy), and set `FD_DENY_FRAME=1`.
- **Single-user model:** This backend mirrors FD Manager's single-portfolio data model. SQLite data files live under `backend/data/` and are gitignored.
- **Validation:** Pydantic v2 validates deposit amounts, rate ranges (`0–50%`), TDS (`0–100%`), date keys (`YYYY-MM-DD`), key/ID character sets, executable attachment MIME types, non-finite floats, and prototype-polluting object keys (`__proto__`, `constructor`, `prototype`).
