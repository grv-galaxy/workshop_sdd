# Frontend UI

## Purpose

Define the React frontend behavior for managing parking spots.

## Requirements

### Requirement: React Application Shell

The frontend SHALL render a React application with a parking management view.

#### Scenario: Load app shell

- WHEN the frontend starts
- THEN the root app renders the parking management interface

### Requirement: Centralized Parking State

The frontend SHALL manage parking state through `ParkingContext`.

#### Scenario: Initial spot fetch

- WHEN the app loads
- THEN `ParkingContext` requests `GET /api/spots`
- AND stores the returned spots in React state

### Requirement: Fetch-Based Actions

The frontend SHALL perform all parking actions with `fetch()` requests to the backend API.

#### Scenario: Add spot

- WHEN an operator submits a new spot
- THEN the frontend sends `POST /api/spots`
- AND updates React state from the API response

#### Scenario: Reserve spot

- WHEN an operator reserves a spot
- THEN the frontend sends `PUT /api/spots/<spot_id>`
- AND updates React state from the API response

#### Scenario: Delete spot

- WHEN an operator deletes a spot
- THEN the frontend sends `DELETE /api/spots/<spot_id>`
- AND removes the spot from React state

### Requirement: No Browser Persistence

The frontend SHALL NOT use `localStorage` or browser persistence for parking state.

#### Scenario: Refresh app state

- WHEN the page reloads
- THEN spot state is loaded from the Flask API
- AND not from browser storage

### Requirement: Operational UI

The frontend SHALL use a direct operational interface suitable for repeated management tasks.

#### Scenario: View spot status

- WHEN spots are displayed
- THEN each spot shows number, hourly rate, reservation state, and available actions

