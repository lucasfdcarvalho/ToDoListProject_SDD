## ADDED Requirements

### Requirement: Project README describes how to run the application
The project SHALL include a root `README.md` that explains the purpose of the application and MUST describe how to install dependencies and run the project locally using the scripts that exist in the repository.

#### Scenario: Read local execution instructions
- **WHEN** a reader opens the `README.md`
- **THEN** the document explains which command installs dependencies and which command starts the application locally

### Requirement: Project README describes how to execute automated tests
The `README.md` SHALL document how to run unit tests, functional tests, and the combined project test command using the scripts available in `package.json`.

#### Scenario: Read test execution instructions
- **WHEN** a reader consults the test section of the `README.md`
- **THEN** the document lists commands for unit tests, E2E tests, and the combined test execution

### Requirement: Project README summarizes project structure and context
The `README.md` SHALL summarize the main technologies, implemented functionality, and the principal project folders relevant to understanding the repository.

#### Scenario: Read repository overview
- **WHEN** a reader opens the `README.md`
- **THEN** the document provides a concise overview of the project, its technologies, and its main directory structure

### Requirement: Project README includes the required reflection section
The `README.md` SHALL end with a section titled `REFLEXAO` containing the reflection text provided by the user about specification evolution, project development, and the role of AI in the process.

#### Scenario: Read reflection section
- **WHEN** a reader reaches the final section of the `README.md`
- **THEN** the document presents the required reflection content under the heading `REFLEXAO`
