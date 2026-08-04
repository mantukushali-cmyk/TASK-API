# Task API

A simple RESTful CRUD API built using **Node.js** and **Express.js**.

This project demonstrates how to build a backend API with Create, Read, Update, and Delete (CRUD) operations, input validation, health check endpoint, and interactive API documentation using Swagger UI.

---

## Features

- RESTful API using Express.js
- Create, Read, Update and Delete tasks
- Input validation
- Health check endpoint
- JSON request/response
- Swagger UI documentation
- SQLite database for persistent storage
- Automatic database and table creation
- Data persists after server restarts

---

## Tech Stack

- Node.js
- Express.js
- SQLite3
- Swagger UI Express
- OpenAPI 3.0

---
## Why SQLite?

SQLite was chosen because it is lightweight, serverless, and stores all data in a single database file (`tasks.db`). It requires no separate database server and is ideal for small backend projects and learning SQL.
---

## Installation

Clone the repository

```bash
git clone https://github.com/mantukushali-cmyk/TASK-API.git
```

Move into the project directory

```bash
cd TASK-API
```

Install dependencies

```bash
npm install
```

---

## Run the Project

```bash
npm start
```

The server will start on

```
http://localhost:3000
```

---
## Database

The application automatically creates a SQLite database file named:

tasks.db
on the first run.

It also automatically creates the `tasks` table and inserts three sample tasks only if the table is empty.
---
# API Endpoints

## Home

### GET /

Returns API information.

Example Response

```json
{
  "name": "Task API",
  "version": "1.0.0",
  "endpoints": [
    "/tasks"
  ]
}
```

---

## Health Check

### GET /health

Response

```json
{
  "status": "OK"
}
```

---

## Get All Tasks

### GET /tasks

Response

```json
[
  {
    "id": 1,
    "title": "Learn Node.js",
    "done": false
  }
]
```

---

## Get Task by ID

### GET /tasks/1

Response

```json
{
  "id": 1,
  "title": "Learn Node.js",
  "done": false
}
```

---

## Create Task

### POST /tasks

Request Body

```json
{
  "title": "Buy Milk"
}
```

Success Response

```json
{
  "id": 4,
  "title": "Buy Milk",
  "done": false
}
```

Validation Error

```json
{
  "error": "Title is required"
}
```

---

## Update Task

### PUT /tasks/1

Request Body

```json
{
  "title": "Learn Express",
  "done": true
}
```

Success Response

```json
{
  "id": 1,
  "title": "Learn Express",
  "done": true
}
```

---

## Delete Task

### DELETE /tasks/1

Response

```
204 No Content
```

---

# Swagger Documentation

Interactive API documentation is available at

```
http://localhost:3000/docs
```

Swagger provides:

- GET endpoints
- POST endpoint
- PUT endpoint
- DELETE endpoint
- Request body examples
- Response codes

---

# Project Structure

```
TASK-API
│
├── node_modules/
├── package.json
├── package-lock.json
├── server.js
├── db.js
├── tasks.db
├── openapi.json
├── README.md
└── .gitignore
```

---


# Example SQL Query

The following SQL query was executed during development:

```sql
SELECT * FROM tasks;
```

Other SQL queries tested:

```sql
SELECT * FROM tasks WHERE done = 1;

SELECT COUNT(*) FROM tasks;

UPDATE tasks SET done = 1;

DELETE FROM tasks WHERE done = 1;
```

---

# Testing

The API was tested using:

- Web Browser
- Thunder Client
- SQLite Viewer
- SQL Queries

---

# Screenshots

## Server Running

![Server Running](screenshots/server-running.png)

---

## GET /

![Home](screenshots/home.png)

---

## GET /health

![Health](screenshots/health.png)

---

## GET /tasks

![Tasks](screenshots/get-tasks.png)

---

## GET /tasks/1

![Task](screenshots/get-task.png)

---

## POST /tasks

![POST](screenshots/post-task.png)

---

## PUT /tasks/1

![PUT](screenshots/put-task.png)

---

## DELETE /tasks/1

![DELETE](screenshots/delete-task.png)

---

## Swagger UI

![Swagger](screenshots/swagger-ui.png)

---

---

## 7. Add Database Screenshot

Replace the screenshots section with:

```md
## Database Screenshot

![SQLite Database](screenshots/sqlite-database.png)
---

# Author

**Mantu Kushali**

GitHub

https://github.com/mantukushali-cmyk

Repository

https://github.com/mantukushali-cmyk/TASK-API

---

## License

This project is developed for learning purposes and backend API practice using Node.js and Express.js.