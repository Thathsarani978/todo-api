# Todo REST API

## 1. Project Description

This project is a Todo REST API developed using Node.js and Express.js.

The API allows users to create, retrieve, update, and delete Todo items. It also supports filtering Todo items by their state and returning data in both JSON and CSV formats.

The application uses an in-memory JavaScript array to simulate a database. Therefore, the data is temporary and will be lost when the server restarts.

In this assignment, the existing application was improved through refactoring, testing, API documentation, and additional response format support.

The application logic was separated from the API routes to improve code organization and testability. Unit tests and integration tests were implemented to verify the functionality of the application. OpenAPI documentation was added using Swagger UI, and CSV support was implemented for the GET /todos endpoint.

## 2. Technologies Used

- Node.js
- Express.js
- JavaScript
- UUID
- Swagger UI Express
- YAML
- Node.js built-in test runner (`node:test`)
- Node.js Assertion module (`node:assert/strict`)
- Supertest
- VS Code REST Client

## 3. Project Structure

```text
todo-api/
│
├── src/
│   ├── docs/
│   │   └── openapi.yaml
│   ├── routes/
│   │   └── todos.js
│   ├── services/
│   │   └── todoService.js
│   ├── app.js
│   └── server.js
│
├── test/
│   ├── unit/
│   │   └── todoService.test.js
│   └── integration/
│       └── todos.test.js
│
├── requests/
│   └── todos.http
│
├── README.md
├── package.json
├── package-lock.json
└── .gitignore
```

## 4. Installation and Setup

### Prerequisites

- Node.js
- npm
- Visual Studio Code
- REST Client extension for testing API requests

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Thathsarani978/todo-api.git
   ```

2. Navigate to the project folder:

   ```bash
   cd todo-api
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   npm start
   ```

The server runs at:

`http://localhost:3000`

### Running Tests

Run all unit and integration tests using:

```bash
npm test
```

The test script uses the Node.js built-in test runner with experimental test coverage enabled.

## 5. Todo Data Structure

Each Todo item contains the following properties:

| Property | Description |
|---|---|
| id | Unique identifier generated using UUID |
| title | Todo title (required) |
| description | Todo description (optional) |
| state | Current state of the Todo |
| dueDate | Due date (optional) |
| createdAt | Date and time when the Todo was created |
| updatedAt | Date and time when the Todo was last updated |

Available Todo states:

- `todo`
- `doing`
- `done`

The default state is `todo`.

## 6. API Endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/todos` | Create a new Todo |
| GET | `/todos` | Retrieve all Todos |
| GET | `/todos/:id` | Retrieve a Todo by ID |
| GET | `/todos?state=todo` | Filter Todos by state |
| PATCH | `/todos/:id` | Update an existing Todo |
| DELETE | `/todos/:id` | Delete a Todo |

The `GET /todos` endpoint supports both JSON and CSV response formats.

## 7. Refactoring and Code Organization

The original implementation contained application logic and HTTP request handling together in the route file.

To improve testability and maintainability, the application was refactored by separating the application logic from the API routes.

The responsibilities are now divided as follows:

### `todoService.js`

This file contains the application logic and functions for:

- Creating Todo items.
- Retrieving all Todo items.
- Filtering Todo items by state.
- Finding a Todo by ID.
- Updating Todo items.
- Deleting Todo items.
- Converting Todo items into CSV format using the `toCsv()` function.

### `todos.js`

This file handles HTTP requests and responses. It calls the corresponding service functions and returns appropriate HTTP status codes and responses.

It also handles content negotiation for JSON