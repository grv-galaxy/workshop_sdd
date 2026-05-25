# Parking Core

## Purpose

Define the core parking domain for spots and reservations.

## Requirements

### Requirement: Parking Spot Inventory

The system SHALL manage parking spots with an identifier, hourly rate, and reserved state.

#### Scenario: Create a parking spot

- WHEN an operator creates a spot with `number` and `rate`
- THEN the system stores the spot
- AND returns the spot with `id`, `number`, `rate`, and `reserved`

#### Scenario: List parking spots

- WHEN the frontend requests the spot inventory
- THEN the system returns all spots as JSON-safe objects

### Requirement: Spot Reservation State

The system SHALL track whether each parking spot is currently reserved.

#### Scenario: Reserve an available spot

- WHEN a spot is updated with `reserved: true`
- THEN the spot is persisted as reserved
- AND future list requests show the spot as reserved

#### Scenario: Release a reserved spot

- WHEN a spot is updated with `reserved: false`
- THEN the spot is persisted as available

### Requirement: Reservation Records

The system SHALL support reservation records associated with spots.

#### Scenario: Create reservation record during reservation

- WHEN a spot is reserved with reservation timing details
- THEN the system can associate a reservation record with that spot
- AND the reservation record includes `spot_id`, `start_time`, and `end_time`

### Requirement: SQLite Persistence

The system SHALL persist parking data to SQLite under the project `instance/` folder.

#### Scenario: Persist state across backend restarts

- GIVEN a spot has been created
- WHEN the backend process restarts
- THEN the spot remains available from the SQLite database

