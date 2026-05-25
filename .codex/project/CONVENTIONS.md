# Project Conventions

## Backend

- Keep `db = SQLAlchemy()` in `backend/__init__.py`.
- Use `create_app()` as the application factory.
- Register API routes through `api_bp` under `/api`.
- Keep models in `backend/models.py`.
- Keep request handlers in `backend/routes.py`.
- Return JSON from API routes.
- Use clear HTTP status codes:
  - `200` for successful reads and updates.
  - `201` for creates.
  - `400` for invalid payloads.
  - `404` for missing resources.

## Database

- Use SQLite for local development.
- Keep the database at `instance/parking.db`.
- Use `os.path` or `pathlib` to build paths.
- Avoid absolute machine-specific database paths.

## Frontend

- Keep API interaction centralized in `frontend/src/context/ParkingContext.jsx`.
- Keep reusable UI in `frontend/src/components/`.
- Prefer direct, operational UI over marketing-style pages.
- Use `fetch()` for all backend communication.
- Do not add `localStorage`, session storage, IndexedDB, or offline browser persistence unless a future OpenSpec explicitly changes that rule.

## OpenSpec

- Store baseline capabilities under `openspec/specs/<capability>/spec.md`.
- Store proposed changes under `openspec/changes/<change-name>/`.
- Keep requirements testable with scenarios.
- Update `tasks.md` as implementation progresses.

