# Around the U.S. — Express API

A REST-style backend project built with **Node.js** and **Express** as part of the *Around the U.S.* application. This version exposes read-only endpoints for users and photo cards, using local JSON files as its data source.

The project focuses on foundational backend concepts: creating an HTTP server, organizing endpoints with Express routers, working with URL parameters, returning JSON responses, and handling resources that do not exist.

## Features

- HTTP server built with Express 5
- Separate routers for users and cards
- Retrieve all users
- Retrieve one user by its unique ID
- Retrieve all photo cards
- Respond with HTTP `404` when a requested user is not found
- Use local JSON datasets without requiring a database
- Development server with automatic restart through Nodemon
- ESLint configured with Airbnb Base

> **Current scope:** This is a **read-only API**. Creating, updating, or deleting users and cards, authentication, database persistence, and frontend integration are not implemented in this version yet.

## Tech stack

| Technology | Role |
| --- | --- |
| Node.js | JavaScript runtime |
| Express 5 | HTTP server and routing |
| JavaScript (CommonJS) | Backend application code |
| JSON | Local user and card data |
| Nodemon | Automatic server restart during development |
| ESLint 8 + Airbnb Base | Code-quality and style checks |

## Project structure

```text
web_project_around_express/
├── app.js                 # Express application and router mounting
├── routes/
│   ├── users.js           # User endpoints
│   └── cards.js           # Card endpoints
├── data/
│   ├── users.json         # Sample users
│   └── cards.json         # Sample photo cards
├── .eslintrc              # ESLint configuration
├── .editorconfig          # Editor settings
├── .gitignore             # Excluded files and directories
├── package.json           # Project scripts and dependencies
├── package-lock.json      # Locked dependency versions
└── README.md
```

## Getting started

### Prerequisites

- **Node.js 18 or later** (required by Express 5)
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/HigorMoriyamaSouza/web_project_around_express.git
cd web_project_around_express
```

Install dependencies:

```bash
npm install
```

### Start the server

For development, use Nodemon:

```bash
npm run dev
```

Or start the application directly with Node.js:

```bash
node app.js
```

By default, the application listens on **http://localhost:3000** and logs:

```text
App listening at port: 3000
```

You can override the port with the `PORT` environment variable. For example, in PowerShell:

```powershell
$env:PORT = 4000
npm run dev
```

> The current `package.json` provides a `dev` script, but **does not define a `start` script**. Use `npm run dev` or `node app.js` rather than `npm start`.

## API reference

**Base URL:** `http://localhost:3000`

| Method | Path | Description | Success response |
| --- | --- | --- | --- |
| `GET` | `/users/listAll` | Returns the user dataset | `200 OK` — JSON array |
| `GET` | `/users/findUser/:id` | Returns the user whose `_id` matches the URL parameter | `200 OK` — JSON object |
| `GET` | `/cards/listAll` | Returns the card dataset | `200 OK` — JSON array |

### Get all users

```http
GET /users/listAll
```

Returns a JSON array of users. Each user contains fields such as `_id`, `name`, `about`, and `avatar`.

### Get a user by ID

```http
GET /users/findUser/dbfe53c3c4d568240378b0c6
```

Example successful response (the avatar URL is shortened here for readability):

```json
{
  "name": "Ada Lovelace",
  "about": "Mathematician, writer",
  "avatar": "https://www.biography.com/...",
  "_id": "dbfe53c3c4d568240378b0c6"
}
```

If no user matches the supplied ID, the API responds with **`404 Not Found`**:

```json
{
  "message": "User not found!"
}
```

The route compares the supplied `id` to the `_id` property of the users in `data/users.json`.

### Get all cards

```http
GET /cards/listAll
```

Returns a JSON array of cards. Each card has fields including:

- `_id` — card identifier
- `name` — card title
- `link` — image URL
- `owner` — user associated with the card
- `likes` — users who liked the card
- `createdAt` — creation timestamp

### Root path

```http
GET /
```

The application explicitly responds with **`404 Not Found`** and:

```json
{
  "message": "Request not found!"
}
```

This custom response currently applies to the root path (`/`); a global JSON 404 handler for every unmatched route has **not** been implemented.

## Testing endpoints

You can test the routes with a browser, Postman, or a terminal.

**Browser:** Open [http://localhost:3000/users/listAll](http://localhost:3000/users/listAll) while the server is running.

**PowerShell:**

```powershell
Invoke-RestMethod http://localhost:3000/users/listAll
Invoke-RestMethod http://localhost:3000/users/findUser/dbfe53c3c4d568240378b0c6
Invoke-RestMethod http://localhost:3000/cards/listAll
```

**curl:**

```bash
curl http://localhost:3000/users/listAll
curl http://localhost:3000/users/findUser/dbfe53c3c4d568240378b0c6
curl http://localhost:3000/cards/listAll
```

To verify error handling, request an ID that is not present in `data/users.json`:

```http
GET /users/findUser/unknown-id
```

The expected status is `404`.

## Available npm scripts

| Command | Action |
| --- | --- |
| `npm run dev` | Starts `nodemon app.js` |
| `npm run lint` | Runs ESLint across the project |
| `npm test` | Currently runs a placeholder command that exits with an error; automated tests have not yet been added |

## Data storage and limitations

User and card data is loaded from `data/users.json` and `data/cards.json`. The API does not currently connect to MongoDB or another database, and its endpoints do not modify data.

The backend is a separate stage in the development of the *Around the U.S.* application. The React frontend is not wired up to this server within this repository. If the frontend is served from a different origin, a suitable CORS configuration may be needed during integration.

## Possible next steps

The following are **future improvements, not features claimed to be implemented**:

- Add user and card creation, update, and deletion routes
- Introduce a database and data models
- Validate incoming request parameters and bodies
- Add consistent JSON responses for all unknown routes and centralized error handling
- Add automated API tests
- Connect the React frontend to the backend, including appropriate CORS settings
- Add authentication and authorization where required

## Learning objectives

This project provides practical experience with Express routing, request parameters, JSON responses, status codes, modular Node.js applications, and API debugging.

## Author

**Higor Moriyama Souza**

- [GitHub profile](https://github.com/HigorMoriyamaSouza)
- [Project repository](https://github.com/HigorMoriyamaSouza/web_project_around_express)
- [LinkedIn](https://www.linkedin.com/in/higormoriyamasouza)

Developed as part of the **TripleTen Web Development** learning program.
