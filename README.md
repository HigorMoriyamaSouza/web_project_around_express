# Around the U.S. — Express & MongoDB API

A REST-style backend for the **Around the U.S.** project, developed with **Node.js**, **Express 5**, **MongoDB**, and **Mongoose 9** as part of the TripleTen software engineering program.

This version stores users and photo cards in MongoDB and provides API endpoints for creating, retrieving, updating, and deleting users, as well as creating, listing, liking, unliking, and deleting cards.

> **Project scope:** Educational backend. Authentication is currently simulated using a fixed user ID; real authentication and card-deletion authorization have **not** been implemented. Do not deploy this version as a publicly accessible production service.

## Features

- Express API with separate user and card routers and controllers
- MongoDB persistence through Mongoose models
- User creation, listing, lookup by ID, updating, and deletion
- Card creation, listing, deletion, and like/unlike functionality
- Mongoose schema validation for required fields, text lengths, and URL formats
- Appropriate `400`, `404`, and `500` responses for several common error cases
- JSON request parsing, a fallback route returning `404` for unmatched endpoints, and database-first startup
- Nodemon for local development and ESLint with Airbnb Base configuration

## Tech stack

| Tool | Purpose |
| --- | --- |
| Node.js (20.19.0 or later for Mongoose 9) | JavaScript runtime |
| Express 5 | HTTP routing and middleware |
| MongoDB | Document database |
| Mongoose 9 | Schemas, validation, and database operations |
| JavaScript (CommonJS) | Application language and module system |
| Nodemon | Development server restarts |
| ESLint 8 + Airbnb Base | Code style and static analysis |

## Project structure

```text
web_project_around_express/
├── app.js                   # Express setup, simulated user, routers, DB connection
├── controllers/
│   ├── users.js             # User request handlers
│   └── cards.js             # Card request handlers
├── routes/
│   ├── users.js             # User endpoint definitions
│   └── cards.js             # Card endpoint definitions
├── models/
│   ├── users.js             # User Mongoose schema and model
│   └── cards.js             # Card Mongoose schema and model
├── package.json             # Scripts and dependencies
├── .eslintrc                # ESLint configuration
├── .editorconfig            # Editor configuration
├── .gitignore               # Ignored files
└── README.md
```

## Local setup

### Prerequisites

1. **Node.js 20.19.0 or later** and npm. Mongoose 9 requires Node.js 20.19.0+.
2. **MongoDB Server** running locally on port **27017**. MongoDB Compass alone is not a database server.
3. Git (to clone the project) and a REST client such as Postman (optional).

### Install

```bash
git clone https://github.com/HigorMoriyamaSouza/web_project_around_express.git
cd web_project_around_express
npm install
```

If your working version is on a feature branch, check out that branch before testing it (for example, `git checkout feat/api_development`).

### Start MongoDB

Make sure the local MongoDB service is running before starting the API. On Windows, you can check for a registered service in PowerShell:

```powershell
Get-Service *mongo*
```

If the service exists but is stopped, start it using the Windows Services app or an elevated PowerShell session.

### Run the API

```bash
npm run dev
```

Or run without Nodemon:

```bash
node app.js
```

The API listens at **http://localhost:3000** by default. Express starts listening **only after the initial MongoDB connection succeeds**. Successful startup logs `MongoDB connection established!` followed by `App listening at port: 3000`. If the initial connection fails, the application logs the error and exits.

The MongoDB database is named **`aroundb`**. The application currently connects using `mongodb://localhost:27017/aroundb`. If `localhost` resolves to IPv6 but MongoDB listens only on IPv4, `mongodb://127.0.0.1:27017/aroundb` is an alternative.

To change the HTTP port in PowerShell:

```powershell
$env:PORT = 4000
npm run dev
```

> `package.json` currently has a `dev` script but does not define `npm start`.

## API endpoints

Base URL: `http://localhost:3000`

### Users

| Method | Route | Description | Normal success |
| --- | --- | --- | --- |
| `POST` | `/users` | Create a user | `201 Created` |
| `GET` | `/users` | List all users | `200 OK` |
| `GET` | `/users/:id` | Retrieve a user by MongoDB ID | `200 OK` |
| `PATCH` | `/users/:id` | Update supplied user fields | `200 OK` |
| `PATCH` | `/users/avatar/:id` | Alias of the general update controller (see limitations) | `200 OK` |
| `DELETE` | `/users/:id` | Delete a user by ID | `200 OK` |

The user schema requires `name` and `about` to be strings of 2–30 characters and `avatar` to be a URL string matching the project's custom validator.

Example creation request:

```http
POST /users
Content-Type: application/json
```

```json
{
  "name": "Ada Lovelace",
  "about": "Software pioneer",
  "avatar": "https://example.com/avatar.png"
}
```

### Cards

| Method | Route | Description | Normal success |
| --- | --- | --- | --- |
| `POST` | `/cards` | Create a card | `201 Created` |
| `GET` | `/cards` | List all cards | `200 OK` |
| `PUT` | `/cards/:id/likes` | Like a card | `200 OK` |
| `DELETE` | `/cards/:id/likes` | Remove the current user's like | `200 OK` |
| `DELETE` | `/cards/:id` | Delete a card | `200 OK` |

The card schema requires a `name` (2–30 characters), a valid image URL in `link`, and an `owner` ObjectId. Cards also include `likes` and a `createdAt` timestamp.

Example creation request:

```http
POST /cards
Content-Type: application/json
```

```json
{
  "name": "Mountain Landscape",
  "link": "https://example.com/mountain.jpg"
}
```

The owner is assigned from the server's simulated `request.user._id`, not from the card creation request.

### Responses and errors

Successful handlers typically wrap returned documents in a `data` property:

```json
{
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Ada Lovelace",
    "about": "Software pioneer",
    "avatar": "https://example.com/avatar.png"
  }
}
```

Common error responses include:

- **400 Bad Request:** An invalid ObjectId or field values that fail schema validation.
- **404 Not Found:** A document or endpoint is not found.
- **500 Internal Server Error:** An unexpected server or database error.

The exact JSON `message` varies by endpoint. Unmatched routes receive `{ "message": "Request not found!" }`.

## Development checks

```bash
npm run lint
```

Manual API tests can be performed in Postman. Recommended cases include successful create/read/update/delete operations, invalid payloads, malformed IDs, nonexistent documents, and duplicate like requests.

> Automated tests are not implemented yet: `npm test` is currently a placeholder that exits with an error.

## Current limitations and next steps

- **Authentication:** `request.user._id` is assigned a hardcoded value by temporary middleware. There is no real login or token verification.
- **Authorization:** Card deletion currently does not verify the requester's ownership of a card.
- **Avatar route:** `PATCH /users/avatar/:id` currently points to the same controller as `PATCH /users/:id`; it is not restricted to the avatar field.
- **Testing:** There is no automated integration test suite yet.
- **Frontend integration:** React frontend connectivity and CORS behavior have not been verified in this repository.

## Author

Higor Moriyama Souza
