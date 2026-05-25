# Parking Management System

## Purpose

Build and evolve a local Parking Management System for managing parking spots, rates, reservation state, and future operational reminders.

## Current Baseline

The project currently contains:

- Flask backend API in `backend/`.
- SQLite database configured under `instance/parking.db`.
- React frontend in `frontend/`.
- OpenSpec workflow files in `openspec/`.

## Core Domain Concepts

- Spot: A parking space with `id`, `number`, `rate`, and `reserved`.
- Reservation: A time-bound record associated with a spot.
- Reminder: A future notification or task tied to a reservation, payment, release time, inspection, maintenance, or admin follow-up.

## Non-Negotiable Constraints

- Keep all implementation inside `SDD`.
- Use `os.path` or `pathlib` for Windows-compatible paths.
- The frontend must call the backend with `fetch()`.
- Do not use browser persistence such as `localStorage`.
- Keep SQLite in the project `instance/` folder.
- Preserve OpenSpec artifacts and update task checkboxes when work is completed.

## Preferred Development Flow

1. Create or update an OpenSpec change for meaningful features.
2. Read `proposal.md`, `design.md`, and `tasks.md` before implementation.
3. Implement in small, verifiable slices.
4. Run backend smoke checks and frontend build checks when dependencies are available.
5. Update OpenSpec task checkboxes immediately after completing work.

