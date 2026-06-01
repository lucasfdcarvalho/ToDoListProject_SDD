## ADDED Requirements

### Requirement: User can filter tasks by status
The system SHALL allow the user to filter the visible task list by status using the options `all`, `pending`, and `completed`. The selected filter MUST affect only the rendered subset and MUST NOT modify the underlying task collection.

#### Scenario: Show all tasks
- **WHEN** the user selects the `all` filter
- **THEN** the interface displays every task currently stored in the collection

#### Scenario: Show only pending tasks
- **WHEN** the user selects the `pending` filter
- **THEN** the interface displays only tasks whose completion status is false

#### Scenario: Show only completed tasks
- **WHEN** the user selects the `completed` filter
- **THEN** the interface displays only tasks whose completion status is true

### Requirement: Filtered views remain consistent after mutations
The system SHALL recalculate the visible list whenever a task is created, edited, completed, reprioritized, or deleted while a filter is active.

#### Scenario: Refresh filtered view after completion
- **WHEN** the user completes a task while the `pending` filter is active
- **THEN** the completed task is removed from the visible pending list immediately

#### Scenario: Refresh filtered view after deletion
- **WHEN** the user deletes a task while any filter is active
- **THEN** the visible filtered list is updated immediately without requiring a page reload
