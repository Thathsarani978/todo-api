
# Todo REST API

## 1. Project Description

This project is a Todo REST API developed using Node.js and Express.js.

The API allows users to create, retrieve, update, and delete Todo items. It supports filtering Todo items by their state and returning data in both JSON and CSV formats.

The application uses an in-memory JavaScript array to simulate a database. Therefore, the data is temporary and will be lost when the server restarts.

The application has been improved through refactoring, unit testing, integration testing, API documentation, CSV response support, and JWT authentication.

JWT authentication is used to protect the Todo endpoints. The application supports access tokens, refresh tokens, HTTP-only cookies, logout functionality, and login rate limiting.

## 2. Technologies Used

- Node.js
- Express.js
- JavaScript
- UUID
- JSON Web Token (jsonwebtoken)
- Cookie Parser
- Express Rate Limit
- dotenv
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
│   ├── databases/
│   │   └── auth.js
│   │
│   ├── docs/
│   │   └── openapi.yaml
│   │
│   ├── middleware/
│   │   ├── rateLimiter.js
│   │   └── verifytoken.js
│   │
│   ├── routes/
│   │   ├── auth.js
│   │   └── todos.js
│   │
│   ├── services/
│   │   ├── auth.js
│   │   └── todoService.js
│   │
│   ├── app.js
│   └── server.js
│
├── test/
│   ├── unit/
│   │   └── todoService.test.js
│   └── intergration/
│       └── todos.test.js
│
├── requests/
│   └── todos.http
│
├── .env
├── .gitignore
├── README.md
├── package.json
└── package-lock.json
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

4. Create a `.env` file in the project root directory.

5. Add the following environment variables:

   ```env
   PORT=3000
   NODE_ENV=development

   JWT_ACCESS_SECRET=your_access_secret
   JWT_REFRESH_SECRET=your_refresh_secret
   ```

   Replace the example secret values with your own secret keys.

6. Start the server:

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

### Authentication Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/login` | Authenticate a user and receive an access token |
| POST | `/auth/refresh` | Generate a new access token using a refresh token |
| POST | `/auth/logout` | Log out and invalidate the refresh token |

### Todo Endpoints

All Todo endpoints require a valid access token in the Authorization header.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/todos` | Create a new Todo |
| GET | `/todos` | Retrieve all Todos |
| GET | `/todos/:id` | Retrieve a Todo by ID |
| GET | `/todos?state=todo` | Filter Todos by state |
| PATCH | `/todos/:id` | Update an existing Todo |
| DELETE | `/todos/:id` | Delete a Todo |

The `GET /todos` endpoint supports both JSON and CSV response formats.

### Authentication Example

Login request:

```json
{
    "username": "jk",
    "password": "sala"
}
```

The login endpoint returns an access token in the response body and sets the refresh token in an HTTP-only cookie.

For protected Todo requests, include the access token in the Authorization header:

```text
Authorization: Bearer YOUR_ACCESS_TOKEN
```

The refresh endpoint uses the refresh token stored in the cookie to generate a new access token.

## 7. JWT Authentication

JWT authentication was implemented to protect the Todo API endpoints.

### Access Token

- Used to access protected Todo endpoints.
- Expires after 15 minutes.
- Sent through the Authorization header using the Bearer token format.

### Refresh Token

- Used to generate a new access token.
- Expires after 7 days.
- Stored in an HTTP-only cookie.
- Can be invalidated when the user logs out.

### Login

The login endpoint checks the submitted username and password against the in-memory user data.

If the credentials are valid, the application generates an access token and a refresh token.

### Refresh Access Token

The refresh endpoint verifies the refresh token and generates a new access token if the token is valid and has not been invalidated.

### Logout

The logout endpoint invalidates the stored refresh token and clears the refresh token cookie.

### Token Verification Middleware

The `verifytoken.js` middleware checks the Authorization header and verifies the access token before allowing access to Todo endpoints.

### Login Rate Limiting

The application uses `express-rate-limit` to limit login attempts.

The login endpoint allows a maximum of 5 requests within a 15-minute window.

## 8. Refactoring and Code Organization

The original implementation contained application logic and HTTP request handling together in the route file.

To improve testability and maintainability, the application logic was separated from the API routes.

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

It also handles content negotiation for JSON and CSV responses.

### Authentication Files

- `auth.js` in the databases folder stores the in-memory user data and refresh tokens.
- `auth.js` in the services folder handles login, token generation, token refresh, and logout logic.
- `auth.js` in the routes folder defines the authentication endpoints.
- `verifytoken.js` verifies access tokens before allowing access to protected Todo endpoints.
- `rateLimiter.js` limits login attempts.

## 9. API Documentation

OpenAPI documentation is available through Swagger UI.

Start the server and open:

`http://localhost:3000/doc`

The documentation includes the authentication and Todo endpoints, request parameters, response formats, and security requirements.

The OpenAPI document is located at:

`src/docs/openapi.yaml`

## 10. Testing

The application uses the Node.js built-in test runner and Supertest.

The existing test suite includes:

- Unit tests for Todo service functions.
- Integration tests for Todo API endpoints.
- Tests for creating, retrieving, updating, and deleting Todo items.
- Tests for invalid input and missing Todo items.

Run the tests using:

```bash
npm test
```

## 11. Notes

- Todo data and authentication user data are stored in memory.
- Data will be lost when the server restarts.
- The example authentication credentials are intended for coursework testing only.
- Passwords are stored as plain text in this educational implementation. This is not suitable for production use.
- The `.env` file contains secret values and should not be committed to GitHub.
