# Tasks

## 1. Backend Scaffold

- [x] Create `backend/` with `__init__.py`, `config.py`, `models.py`, `routes.py`, and `run.py`.
- [x] Implement the Flask app factory in `backend/__init__.py`.
- [x] Initialize Flask-SQLAlchemy and Flask-CORS.
- [x] Register `api_bp` under the `/api` URL prefix.

## 2. Database Configuration

- [x] Implement `Config` in `backend/config.py`.
- [x] Build the SQLite path dynamically with `os.path` for `instance/parking.db`.
- [x] Ensure the project `instance/` folder exists before database creation.
- [x] Set `SQLALCHEMY_TRACK_MODIFICATIONS = False`.

## 3. Models

- [x] Define the `Spot` model with `id`, `number`, `rate`, and `reserved`.
- [x] Add `Spot.to_dict()` for JSON responses.
- [x] Define the `Reservation` model with `spot_id`, `start_time`, and `end_time`.
- [x] Add a relationship between reservations and spots if useful for ORM navigation.

## 4. API Routes

- [x] Define `api_bp` in `backend/routes.py`.
- [x] Implement `GET /api/spots`.
- [x] Implement `POST /api/spots`.
- [x] Implement `PUT /api/spots/<spot_id>`.
- [x] Implement `DELETE /api/spots/<spot_id>`.
- [x] Return consistent JSON payloads and useful HTTP status codes.

## 5. Backend Entry Point and Dependencies

- [x] Implement `backend/run.py` to start the Flask development server on port `5000` with `debug=True`.
- [x] Create root `requirements.txt` with `Flask`, `Flask-SQLAlchemy`, and `Flask-CORS`.
- [x] Smoke-check that the backend imports and app factory can initialize.

## 6. Frontend Scaffold

- [x] Create `frontend/public/`.
- [x] Create `frontend/src/components/`.
- [x] Create `frontend/src/context/`.
- [x] Create `frontend/src/index.js`.
- [x] Create `frontend/src/App.jsx`.
- [x] Create root `package.json` with React frontend build scripts and dependencies.

## 7. Frontend State and API Integration

- [x] Implement `ParkingContext.jsx` with `ParkingProvider`.
- [x] Add an `API_BASE_URL` set to `http://127.0.0.1:5000/api`.
- [x] Fetch the initial spot list from `GET /spots`.
- [x] Implement `addSpot` using `POST /spots`.
- [x] Implement `updateSpot` using `PUT /spots/<spot_id>`.
- [x] Implement `deleteSpot` using `DELETE /spots/<spot_id>`.
- [x] Implement `reserveSpot` using `PUT /spots/<spot_id>`.
- [x] Verify no frontend code uses `localStorage`.

## 8. UI Components

- [x] Implement `SpotList.jsx` to render spots and provide add/update flows.
- [x] Implement `SpotCard.jsx` to show spot number, rate, reserved state, and action controls.
- [x] Wire `SpotList` and `SpotCard` to `ParkingContext`.
- [x] Configure React Router in `App.jsx` and wrap the UI with `ParkingProvider`.

## 9. Verification

- [x] Confirm the required folder architecture exists.
- [x] Confirm backend CRUD endpoints work with JSON payloads.
- [x] Confirm frontend actions call `http://127.0.0.1:5000/api`.
- [x] Confirm reservation state is persisted through SQLite rather than browser storage.
- [x] Run available backend and frontend smoke checks.
