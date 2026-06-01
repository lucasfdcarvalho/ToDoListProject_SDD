## ADDED Requirements

### Requirement: Required task fields are validated consistently
The system SHALL validate required task fields during both creation and editing. The task title MUST be required, and any validation failure MUST prevent persistence and inform the user through a visible error state.

#### Scenario: Reject empty title during creation
- **WHEN** the user submits a new task without a valid title
- **THEN** the system MUST NOT create or persist the task and MUST display a validation message

#### Scenario: Reject empty title during editing
- **WHEN** the user submits an edit for an existing task without a valid title
- **THEN** the system MUST NOT save the edit and MUST display a validation message

### Requirement: Tasks are persisted locally
The system SHALL persist the task collection in local storage after successful changes and SHALL restore the latest valid stored collection when the application starts.

#### Scenario: Restore tasks on application load
- **WHEN** the application starts and valid task data exists in local storage
- **THEN** the system restores the stored tasks into memory and renders them in the interface

#### Scenario: Persist mutation results
- **WHEN** the user creates, edits, completes, reprioritizes, or deletes a task successfully
- **THEN** the system updates local storage to reflect the latest task collection

### Requirement: Invalid persisted data is handled safely
The system SHALL protect the application from invalid or corrupted local task data by falling back to a safe empty state instead of throwing an unhandled error.

#### Scenario: Handle malformed local storage payload
- **WHEN** the application starts and the stored task payload is malformed or incompatible
- **THEN** the system initializes with an empty task list and remains usable

#### Scenario: Ignore tasks with invalid structure
- **WHEN** the application restores locally stored data containing tasks with missing required fields or invalid priority values
- **THEN** the system MUST reject the invalid entries or the invalid payload safely and MUST NOT crash the application
