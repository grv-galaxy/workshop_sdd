# Project Documentation

## Overview
This project is a **Parking Management System** with a **Flask** backend API and a **React** frontend UI. The backend stores parking‑spot data, reservations and rates in a SQLite database using **SQLAlchemy**. The frontend provides a user‑friendly interface to view spots, reserve them, and manage rates.

## Tech Stack
| Layer | Technology |
|-------|------------|
| Backend | Python 3, Flask, Flask‑SQLAlchemy, Flask‑CORS, SQLite |
| Frontend | React (Create‑React‑App), JavaScript (ES6+), HTML, CSS |
| Development | VS Code, npm, virtualenv |

## Prerequisites
- **Python 3.x** (installed on your system)
- **Node.js** (v14+ recommended) and **npm**
- Windows OS (paths are Windows‑style in this repo)

## Repository Structure
```
workShop_project/
├─ backend/                # Flask application
│   ├─ __init__.py         # Application factory, registers CORS & blueprints
│   ├─ config.py           # Configuration (SQLALCHEMY_DATABASE_URI, etc.)
│   ├─ models.py           # SQLAlchemy models (Spot, Reservation)
│   ├─ routes.py           # Blueprint with CRUD API endpoints
│   ├─ run.py              # Entry point – runs the Flask development server
│   └─ instance/           # Holds the SQLite DB file (parking.db)
│
├─ frontend/               # React UI
│   ├─ public/             # Static assets (index.html, favicon, etc.)
│   └─ src/                # Source code
│       ├─ components/     # Reusable React components (SpotCard, etc.)
│       ├─ context/        # ParkingContext.jsx – state management & API calls
│       ├─ App.jsx          # Root component that sets up routing
│       └─ index.js         # React entry point
│
├─ package.json            # npm dependencies for the frontend
├─ package-lock.json       # lockfile for npm
├─ requirements.txt        # Python dependencies for the backend
├─ document.md             # **This file** – project documentation
└─ venv/                   # Python virtual environment (generated locally)
```

## Backend Details
- **`backend/__init__.py`** – Creates the Flask app, enables CORS (`CORS(app)`), loads configuration, initializes the `db` object and registers the `api_bp` blueprint under the `/api` prefix.
- **`backend/config.py`** – Holds the `Config` class. The SQLite DB lives at `instance/parking.db`; the path is built with `os.path.join(basedir, 'instance', 'parking.db')`.
- **`backend/models.py`** – Defines two ORM models:
  - `Spot` – Represents a parking spot (id, number, rate, reserved, etc.) with a `to_dict()` helper for JSON serialization.
  - `Reservation` – Stores reservation details (spot_id, start_time, end_time).
- **`backend/routes.py`** – Flask **Blueprint** named `api_bp` exposing the following endpoints:
  - `GET /api/spots` – List all spots.
  - `POST /api/spots` – Create a new spot.
  - `PUT /api/spots/<int:id>` – Update a spot (e.g., change rate or reservation status).
  - `DELETE /api/spots/<int:id>` – Delete a spot.
- **`backend/run.py`** – Simple script to start the development server:
  ```python
  from backend import create_app
  app = create_app()
  if __name__ == '__main__':
      app.run(debug=True, port=5000)
  ```
- **`requirements.txt`** – Lists backend dependencies:
  ```text
  Flask
  Flask‑SQLAlchemy
  Flask‑CORS
  ```

## Frontend Details
- **`frontend/src/context/ParkingContext.jsx`** – React context that keeps the UI state, fetches data from the Flask API, and provides helper functions (`addSpot`, `updateSpot`, `deleteSpot`, `reserveSpot`). Replace the previous `localStorage` logic with `fetch()` calls to the backend endpoints.
- **`frontend/src/App.jsx`** – Sets up routing (React Router) and wraps the app with `ParkingProvider`.
- **Component files** (`SpotCard.jsx`, `SpotList.jsx`, etc.) – Render UI based on the context data.

## How to Run the Project
### 1. Clone the repository (if you haven't already)
```bash
git clone <repo-url>
cd workShop_project
```
### 2. Set up the backend
```bash
# Create a virtual environment (if not present)
python -m venv venv
# Activate it
venv\Scripts\activate
# Install Python packages
pip install -r requirements.txt
# Initialise the SQLite DB (run once)
python -c "from backend import create_app; app = create_app();"  # this creates instance/parking.db
# Start the Flask server
python run.py
```
The backend will be available at **`http://127.0.0.1:5000/api`**.

### 3. Set up the frontend
```bash
cd frontend
npm install   # installs React & other JS deps
npm start      # starts the React dev server on http://localhost:3000
```
The React app automatically talks to the Flask backend (CORS is enabled).

### 4. Using the Application
- Open **`http://localhost:3000`** in your browser.
- Create, edit, delete, or reserve parking spots via the UI. All changes are persisted in the SQLite DB on the backend.

## Development Tips
- **Hot‑reload**: Both Flask (`debug=True`) and React (`npm start`) support hot reloading. Change a file and the server will restart automatically.
- **Database migrations**: For simple projects `db.create_all()` is enough. For larger schemas consider Flask‑Migrate.
- **Testing**: Use `pytest` on the backend and `Jest`/`React Testing Library` for the frontend.

---
*Generated by Antigravity – your AI coding partner.*
