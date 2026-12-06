# Users REST API

A simple REST API built with **Node.js** and **Express** that manages a list of users (CRUD).

This is a learning project I built to practice backend fundamentals: HTTP methods, routing, JSON, status codes, and Git.

## Features

| Method | Endpoint      | Description            |
|--------|---------------|------------------------|
| GET    | `/users`      | Get all users          |
| GET    | `/users/:id`  | Get one user by id     |
| POST   | `/users`      | Create a new user      |
| PUT    | `/users/:id`  | Update a user          |
| DELETE | `/users/:id`  | Delete a user          |

- Returns `404` when a user is not found
- Returns `201` when a user is created
- Unique ids are generated with a counter, so ids are never reused after a delete

## Tech stack

- Node.js
- Express
- VS Code REST Client (for testing, see `requests.http`)

## How to run

```bash
npm install
node index.js
```

The server runs on `http://localhost:3000`.

## Example request

```http
POST http://localhost:3000/users
Content-Type: application/json

{
  "name": "Ayse",
  "age": 22
}
```

## Notes

Data is stored in memory, so it resets when the server restarts. Next step: connect a database (SQLite).