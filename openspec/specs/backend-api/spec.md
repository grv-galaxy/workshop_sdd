# Backend API

## Purpose

Define the Flask API contract for the Parking Management System.

## Requirements

### Requirement: API Prefix

The backend SHALL expose parking routes under the `/api` prefix.

#### Scenario: Public spot endpoint path

- WHEN the frontend calls `http://127.0.0.1:5000/api/spots`
- THEN the backend handles the request through the registered API blueprint

### Requirement: Spot CRUD

The backend SHALL provide CRUD operations for parking spots.

#### Scenario: Get spots

- WHEN `GET /api/spots` is requested
- THEN the backend returns a JSON array of spots

#### Scenario: Create spot

- WHEN `POST /api/spots` receives valid `number` and `rate`
- THEN the backend creates a spot
- AND returns HTTP `201`

#### Scenario: Update spot

- WHEN `PUT /api/spots/<spot_id>` receives valid fields
- THEN the backend updates the matching spot
- AND returns the updated spot

#### Scenario: Delete spot

- WHEN `DELETE /api/spots/<spot_id>` is requested for an existing spot
- THEN the backend deletes the spot
- AND returns a JSON success payload

### Requirement: JSON Error Handling

The backend SHALL return JSON error responses for invalid requests where practical.

#### Scenario: Missing spot number

- WHEN `POST /api/spots` omits `number`
- THEN the backend returns HTTP `400`
- AND includes an `error` field in the JSON response

### Requirement: CORS

The backend SHALL enable CORS for local frontend development.

#### Scenario: Frontend development call

- WHEN the React frontend calls the Flask API from a local development server
- THEN CORS allows the request

