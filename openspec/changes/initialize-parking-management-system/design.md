# Design

## Architecture

The change establishes a two-part application rooted at `workShop_project/`:

- `backend/` contains the Flask API, persistence configuration, SQLAlchemy models, and local development entry point.
- `frontend/` contains the React UI, reusable spot components, and a context provider responsible for all API interaction.

The backend owns the source of truth for parking spots and reservation state. The frontend keeps only in-memory React state hydrated from API responses and does not persist parking data in browser storage.

## Backend Design

### Application Factory

`backend/__init__.py` will define the Flask app factory and SQLAlchemy extension instance. The factory will load `Config`, initialize `db`, enable CORS, register `api_bp` with `url_prefix="/api"`, and create database tables during local startup.

This keeps application setup centralized and makes imports predictable for `models.py`, `routes.py`, and `run.py`.

### Configuration

`backend/config.py` will compute the SQLite database path dynamically:

- Resolve the project root from the backend module location.
- Ensure an `instance/` directory path is used.
- Set `SQLALCHEMY_DATABASE_URI` to a SQLite URI for `instance/parking.db`.
- Disable `SQLALCHEMY_TRACK_MODIFICATIONS`.

The path logic should use `os.path.abspath`, `os.path.dirname`, and `os.path.join` so the project runs cleanly on Windows.

### Data Model

`Spot` represents an individual parking spot:

- `id`: integer primary key.
- `number`: required spot identifier visible in the UI.
- `rate`: numeric parking rate.
- `reserved`: boolean reservation flag.
- `to_dict()`: converts model instances to JSON-safe dictionaries.

`Reservation` records reservation timing for a spot:

- `id`: integer primary key for ORM stability.
- `spot_id`: foreign key to `Spot.id`.
- `start_time`: date-time string or DateTime column.
- `end_time`: date-time string or DateTime column.

For the greenfield baseline, the spot-level `reserved` flag is enough to drive the requested `reserveSpot` interaction. Reservation records can be created or expanded in later changes if time-window behavior becomes part of the product.

### API Routes

`backend/routes.py` will define `api_bp = Blueprint("api", __name__)`.

Routes will follow JSON request and response conventions:

- `GET /spots` returns a list of serialized spots.
- `POST /spots` accepts `number`, `rate`, and optional `reserved`, creates a spot, and returns the created spot.
- `PUT /spots/<spot_id>` accepts partial updates for `number`, `rate`, and `reserved`, then returns the updated spot.
- `DELETE /spots/<spot_id>` deletes the spot and returns a success payload.

Because the blueprint is registered with `/api`, the public endpoints are served under `http://127.0.0.1:5000/api/spots`.

## Frontend Design

### App Shell

`frontend/src/App.jsx` will wrap the route tree with `ParkingProvider`. The first route can render a simple parking management view backed by `SpotList`.

React Router is included to establish the expected app structure even if the initial version has a single page.

### Parking Context

`frontend/src/context/ParkingContext.jsx` will centralize:

- `spots`
- loading and error state
- initial fetch of all spots
- `addSpot`
- `updateSpot`
- `deleteSpot`
- `reserveSpot`

All operations will call the Flask API with `fetch()` and then reconcile React state from returned JSON. No action will read from or write to `localStorage`.

### Components

`SpotList.jsx` will render the collection of spots and coordinate user actions.

`SpotCard.jsx` will display one spot's number, rate, reservation state, and action controls for reserving, updating, or deleting the spot.

The initial UI should be functional and direct rather than decorative, since this is an operational management tool.

## Dependency Design

`requirements.txt` will include the Flask stack:

```text
Flask
Flask-SQLAlchemy
Flask-CORS
```

`package.json` will provide frontend scripts and dependencies suitable for a React app using JavaScript, React DOM, and React Router.

## Windows Compatibility

The backend database path will be built with `os.path` rather than hard-coded separators. Local commands and documentation should avoid Unix-only assumptions.

## Risks and Mitigations

- API and frontend path mismatch: define a single `API_BASE_URL` constant in `ParkingContext.jsx`.
- SQLite file creation path issues: ensure the `instance/` path is created before database initialization.
- Circular imports between `db`, models, and routes: keep `db` in `backend/__init__.py` and import models inside route modules after `db` exists.
- Browser state drift after mutations: use API responses to update React state instead of optimistic-only changes.
