# Reminders

## Purpose

Define future reminder and follow-up behavior for reservations and operations.

## Requirements

### Requirement: Reminder Entity

The system SHALL support reminders tied to parking operations.

#### Scenario: Reminder fields

- WHEN a reminder is stored
- THEN it includes an `id`, `type`, `title`, `due_time`, `status`, and optional `spot_id`

### Requirement: Reservation End Reminder

The system SHALL be able to create a reminder when a reservation has an expected end time.

#### Scenario: Create release reminder

- GIVEN a spot is reserved with an `end_time`
- WHEN the reservation is saved
- THEN the system can create a reminder for the reservation end time

### Requirement: Manual Admin Reminder

The system SHALL allow an admin to create reminders not directly tied to reservations.

#### Scenario: Create maintenance reminder

- WHEN an admin creates a maintenance reminder for a spot
- THEN the reminder is stored with type `maintenance`
- AND appears in upcoming reminders

### Requirement: Reminder Status

The system SHALL track reminder status.

#### Scenario: Complete reminder

- GIVEN a reminder is pending
- WHEN an admin marks it complete
- THEN the reminder status changes to `completed`

#### Scenario: Cancel reminder

- GIVEN a reminder is pending
- WHEN an admin cancels it
- THEN the reminder status changes to `cancelled`

### Requirement: Upcoming Reminder List

The system SHALL provide a way to list upcoming reminders.

#### Scenario: View upcoming reminders

- WHEN the frontend requests upcoming reminders
- THEN the backend returns pending reminders ordered by due time

### Requirement: Reminder Types

The system SHALL support at least these reminder types:

- `release`
- `inspection`
- `maintenance`
- `payment`
- `follow_up`

#### Scenario: Validate reminder type

- WHEN a reminder is created with an unsupported type
- THEN the backend rejects the request with a validation error

