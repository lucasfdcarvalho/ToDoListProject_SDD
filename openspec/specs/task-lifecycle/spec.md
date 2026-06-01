## ADDED Requirements

### Requirement: User can edit existing tasks
The system SHALL allow the user to edit the title of an existing task through the interface. The edited value MUST be validated before saving, MUST preserve the task identifier, and MUST update the interface and persisted data immediately after a successful save.

#### Scenario: Save task edit with valid title
- **WHEN** the user edits an existing task and submits a non-empty title
- **THEN** the system updates that task title, preserves its identifier, refreshes the interface immediately, and persists the change locally

#### Scenario: Reject invalid edited title
- **WHEN** the user attempts to save an edited task with an empty value or whitespace-only value
- **THEN** the system MUST NOT save the edit and MUST display a validation message to the user

### Requirement: User can delete existing tasks
The system SHALL allow the user to remove an existing task from the collection through the interface. A successful deletion MUST remove the task from the visible list, update persisted data, and update any derived counts or filtered views.

#### Scenario: Delete existing task
- **WHEN** the user confirms deletion of an existing task
- **THEN** the system removes the task from the collection, updates the interface immediately, and persists the new collection locally

#### Scenario: Handle deletion of unknown task safely
- **WHEN** the system receives a deletion request for a task that no longer exists
- **THEN** the system MUST fail safely without corrupting the current task collection

### Requirement: User can define task priority
The system SHALL support task priority with the allowed values `low`, `medium`, and `high`. Every task MUST have a priority value, and the system MUST apply `medium` as the default when no explicit priority is provided during creation.

#### Scenario: Apply default priority on creation
- **WHEN** the user creates a task without selecting a priority
- **THEN** the system saves the task with priority `medium`

#### Scenario: Change task priority
- **WHEN** the user updates the priority of an existing task with a valid priority value
- **THEN** the system updates the task, refreshes the visual representation, and persists the new priority locally

#### Scenario: Reject invalid priority value
- **WHEN** the system receives a priority value outside `low`, `medium`, or `high`
- **THEN** the system MUST reject the change and MUST NOT persist invalid data
