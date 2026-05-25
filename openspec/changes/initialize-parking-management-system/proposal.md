# Initialize Parking Management System

## Summary

Create a greenfield full-stack Parking Management System scaffold under `workShop_project/` with a Flask API backend, SQLite persistence through Flask-SQLAlchemy, and a React frontend UI that communicates with the backend through fetch-based API calls.

## Motivation

The project needs a clean baseline architecture that separates backend API responsibilities from frontend state and presentation. Establishing the required folder structure, configuration files, data models, CRUD API routes, and React application entry points up front will make the implementation predictable, Windows-friendly, and ready for iterative feature work.

## Scope

- Add a `backend/` Flask application package with an app factory, configuration, SQLAlchemy models, API blueprint, and development server entry point.
- Add a `frontend/` React application structure with public assets, source entry point, root app layout, reusable parking spot components, and global parking state context.
- Add root dependency files for Python and npm-based frontend tooling.
- Configure SQLite to live in the project `instance/` folder using dynamic `os.path` logic.
- Ensure all frontend data mutations use `fetch()` against `http://127.0.0.1:5000/api`.

## Non-Goals

- Authentication, authorization, user accounts, and role management.
- Payment processing, pricing rules beyond a per-spot rate field, and reporting dashboards.
- Deployment, production WSGI setup, CI/CD, Docker, or cloud database configuration.
- Offline persistence in the browser, including `localStorage` or similar client-side storage.

## Delta Specifications

### ADDED Requirement: Project Layout

The workspace SHALL contain the following top-level project structure:

```text
workShop_project/
  backend/
    __init__.py
    config.py
    models.py
    routes.py
    run.py
  frontend/
    public/
    src/
      components/
        SpotCard.jsx
        SpotList.jsx
      context/
        ParkingContext.jsx
      App.jsx
      index.js
  requirements.txt
  package.json
```

### ADDED Requirement: Flask Backend API

The backend SHALL provide a Python 3 Flask application using Flask-SQLAlchemy, Flask-CORS, and SQLite.

The `backend/__init__.py` module SHALL expose an app factory that:

- Creates the Flask application.
- Loads `Config`.
- Initializes SQLAlchemy.
- Enables CORS.
- Registers the API blueprint under the `/api` prefix.
- Ensures database tables can be created for local development.

The `backend/config.py` module SHALL define a `Config` class whose `SQLALCHEMY_DATABASE_URI` points to `instance/parking.db` using dynamic `os.path` logic compatible with Windows paths.

### ADDED Requirement: Parking Models

The `backend/models.py` module SHALL define:

- `Spot` with `id`, `number`, `rate`, `reserved`, and `to_dict()`.
- `Reservation` with `spot_id`, `start_time`, and `end_time`.

`Spot.to_dict()` SHALL produce JSON-safe values suitable for frontend rendering.

### ADDED Requirement: Spot CRUD Routes

The `backend/routes.py` module SHALL define a Flask Blueprint named `api_bp`.

The blueprint SHALL expose CRUD endpoints for `/api/spots`:

- `GET /api/spots` lists all spots.
- `POST /api/spots` creates a spot.
- `PUT /api/spots/<id>` updates a spot, including reservation state.
- `DELETE /api/spots/<id>` deletes a spot.

### ADDED Requirement: Development Server

The `backend/run.py` module SHALL start the Flask development server on port `5000` with `debug=True`.

### ADDED Requirement: React Frontend

The frontend SHALL follow a Create React App-compatible source layout while remaining simple enough for local development.

The `frontend/src/context/ParkingContext.jsx` module SHALL provide global parking state and actions:

- `addSpot`
- `updateSpot`
- `deleteSpot`
- `reserveSpot`

Each action SHALL use `fetch()` against `http://127.0.0.1:5000/api` and SHALL NOT use `localStorage`.

The `frontend/src/App.jsx` module SHALL configure React Router and wrap the UI with `ParkingProvider`.

The `frontend/src/index.js` module SHALL mount the React application into the DOM.

### ADDED Requirement: Dependency Manifests

The root `requirements.txt` SHALL include:

- `Flask`
- `Flask-SQLAlchemy`
- `Flask-CORS`

The root `package.json` SHALL provide base npm configuration for building and running the frontend UI.

## Functional Milestones

1. Backend package and SQLite configuration scaffold exists.
2. SQLAlchemy models support spots and reservations.
3. `/api/spots` CRUD routes are available through the `/api` blueprint prefix.
4. React app shell renders the parking management UI.
5. Parking context performs all reads and mutations through backend API calls.
6. Root dependency manifests support local setup on Windows.
