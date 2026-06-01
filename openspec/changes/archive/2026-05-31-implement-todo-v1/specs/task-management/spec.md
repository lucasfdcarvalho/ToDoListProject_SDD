## ADDED Requirements

### Requirement: User can create tasks
The system SHALL allow the user to create a new task by submitting a non-empty text value through the interface. Each created task MUST receive a unique identifier and be added to the in-memory task collection.

#### Scenario: Create task with valid text
- **WHEN** the user submits a task description with non-empty content
- **THEN** the system creates a new task with a unique identifier, incomplete status, and displays it in the task list

#### Scenario: Reject empty task
- **WHEN** the user submits an empty value or a value containing only whitespace
- **THEN** the system MUST NOT create a task or add a new item to the task list

### Requirement: User can list all created tasks
The system SHALL display all created tasks in a visible list and MUST keep the rendered list synchronized with the current in-memory state after each successful change.

#### Scenario: Display created tasks
- **WHEN** one or more tasks exist in memory
- **THEN** the interface displays every task currently stored in the task collection

#### Scenario: Refresh list after task creation
- **WHEN** a new task is successfully created
- **THEN** the task list is updated immediately to include the new item

### Requirement: User can mark tasks as completed
The system SHALL allow the user to mark an existing task as completed, update the task status in memory, and reflect that change immediately in the interface with a visual distinction.

#### Scenario: Mark task as completed
- **WHEN** the user triggers the completion action for an existing task
- **THEN** the system updates that task status to completed and renders the completed state immediately

#### Scenario: Completed task has visual distinction
- **WHEN** a task has completed status
- **THEN** the interface displays that task with a visual style that distinguishes it from incomplete tasks

### Requirement: Functional changes must be validated by tests
The system development process MUST require automated validation for each functional change in this version through unit tests for business rules and functional tests for user flows that are affected by the change.

#### Scenario: Validate business rules with unit tests
- **WHEN** a functional rule is added or changed in task management
- **THEN** the codebase includes unit tests covering the affected business behavior

#### Scenario: Validate user flow with functional tests
- **WHEN** a user-visible flow is added or changed in task management
- **THEN** the codebase includes functional tests covering the affected interface behavior end to end
