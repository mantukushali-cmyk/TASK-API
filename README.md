# Task API

A simple RESTful CRUD API built using **Node.js**, **Express.js**, and **PostgreSQL**.

This project demonstrates how to build a backend API with Create, Read, Update, and Delete (CRUD) operations, input validation, health checks, Swagger API documentation, Docker containerization, PostgreSQL integration, layered architecture, and persistent database storage.

---

## Features

- RESTful API using Express.js
- Create, Read, Update, and Delete (CRUD) tasks
- Input validation and error handling
- Health check endpoint
- Structured JSON request/response format
- Swagger UI interactive API documentation
- OpenAPI 3.0 specification
- PostgreSQL database integration
- PostgreSQL running inside Docker
- Docker Compose for running the complete application stack
- Named Docker volume for persistent database storage
- Repository Pattern for database access
- Service Layer for application/business logic
- Environment-based database configuration
- Database initialization using SQL
- Data persistence across application and container restarts

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API framework |
| PostgreSQL | Relational database |
| Docker | Containerization |
| Docker Compose | Multi-container orchestration |
| `pg` | PostgreSQL client for Node.js |
| Swagger UI Express | Interactive API documentation |
| OpenAPI 3.0 | API specification |
| dotenv | Environment variable configuration |

---

## Architecture

The application uses a layered architecture to separate HTTP handling, application logic, and database access.

```text
HTTP Request
     ↓
API Routes (server.js)
     ↓
TaskService
     ↓
PostgresTaskRepository
     ↓
PostgreSQL Container
     ↓
Persistent Docker Volume
```

### Layers

**API Routes** — `server.js`

Handles:
- HTTP requests
- HTTP responses
- Request validation
- API endpoints
- Swagger UI

**Service Layer** — `services/TaskService.js`

Handles application logic and communicates with the repository.

**Repository Layer** — `repositories/PostgresTaskRepository.js`

Handles PostgreSQL database operations such as:
- Fetching tasks
- Fetching a task by ID
- Creating tasks
- Updating tasks
- Deleting tasks

**Database**

PostgreSQL runs inside a Docker container and stores its data in a persistent Docker volume.

### Storage Migration

The previous SQLite database implementation was replaced with a PostgreSQL repository.

The API endpoints and their external behavior remain unchanged. Database operations are now isolated inside `PostgresTaskRepository`, while `TaskService` handles the application logic.

This demonstrates that changing the underlying storage implementation does not require rewriting the API layer.

The database technology changed from SQLite to PostgreSQL, while the REST API contract remains the same.

---

## Getting Started

### Prerequisites

Make sure the following are installed:
- Git
- Docker Desktop
- Docker Compose

Docker Compose is included with modern Docker Desktop installations.

You can verify Docker with:

```bash
docker --version
```

and:

```bash
docker compose version
```

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/mantukushali-cmyk/TASK-API.git
```

**2. Navigate to the project**

```bash
cd TASK-API
```

**3. Install Node.js dependencies**

```bash
npm install
```

The application can be run using Docker Compose, so PostgreSQL does not need to be installed separately on the host machine.

---

## Environment Variables

The application uses an environment variable for the PostgreSQL connection string.

Create a `.env` file in the project root:

```
PORT=3000
DATABASE_URL=postgresql://postgres:postgres@db:5432/taskdb
```

**Important:** The actual `.env` file contains environment-specific configuration and should not be committed to Git.

A `.env.example` file is included in the repository as a template:

```
PORT=3000
DATABASE_URL=postgresql://postgres:postgres@db:5432/taskdb
```

The `.gitignore` file contains:

```
node_modules/
.env
tasks.db
```

---

## Running the Application with Docker

The entire stack consists of:

```
Node.js + Express API
        +
PostgreSQL Database
```

Both services are managed using Docker Compose.

### Start the application

Build the application image and start the complete stack:

```bash
docker compose up --build
```

The application and database will start together.

### Run in background mode

To run the containers in detached mode:

```bash
docker compose up -d
```

This allows the terminal to be used for other commands.

### Check running containers

Run:

```bash
docker compose ps
```

Expected services:
- `task-api`
- `task-api-postgres`

Both should have a status similar to: `Up`

### Stop the application

To stop and remove the containers:

```bash
docker compose down
```

The PostgreSQL data volume remains intact.

**Important:** Do not use:

```bash
docker compose down -v
```

if you want to preserve the database. The `-v` option removes the Docker volume and therefore deletes the stored PostgreSQL data.

---

## Access Points

Once the application is running:

| Resource | URL |
|---|---|
| API | http://localhost:3000 |
| Health Check | http://localhost:3000/health |
| Swagger Documentation | http://localhost:3000/docs |
| Tasks | http://localhost:3000/tasks |

---

## PostgreSQL Configuration

PostgreSQL runs inside its own Docker container.

Default configuration:

| Setting | Value |
|---|---|
| Database | taskdb |
| Username | postgres |
| Password | postgres |
| Port | 5432 |
| Docker Service | db |

The application connects to PostgreSQL using:

```
postgresql://postgres:postgres@db:5432/taskdb
```

The hostname `db` refers to the PostgreSQL service defined in `docker-compose.yml`.

---

## Persistent Database Storage

PostgreSQL uses a named Docker volume:

```yaml
volumes:
  - postgres_data:/var/lib/postgresql/data
```

The volume is declared in `docker-compose.yml`:

```yaml
volumes:
  postgres_data:
```

This means PostgreSQL data is stored outside the lifecycle of the database container.

Therefore:

```
Container removed
       ↓
Volume remains
       ↓
Database data remains
       ↓
New PostgreSQL container
       ↓
Same data available
```

---

## Database Initialization

The database schema is defined in `schema.sql`.

The `tasks` table is created using:

```sql
CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    done BOOLEAN NOT NULL DEFAULT FALSE
);
```

The database initialization script is mounted into PostgreSQL through Docker Compose.

Example:

```yaml
volumes:
  - postgres_data:/var/lib/postgresql/data
  - ./schema.sql:/docker-entrypoint-initdb.d/schema.sql
```

The initial sample tasks are also inserted when the database is initialized.

---

## Database Schema

The `tasks` table contains:

| Column | Type | Description |
|---|---|---|
| id | SERIAL | Unique task identifier |
| title | TEXT | Task title |
| done | BOOLEAN | Task completion status |

Example record:

```json
{
  "id": 1,
  "title": "Learn Node.js",
  "done": false
}
```

---

## Persistence Verification

Database persistence was explicitly tested.

**Step 1 — Start the application**

```bash
docker compose up -d
```

**Step 2 — Create a task**

A new task was created using `POST /tasks`.

Request:

```json
{
  "title": "Docker Persistence Test"
}
```

The task was successfully stored in PostgreSQL.

Example:

```json
{
  "id": 4,
  "title": "Docker Persistence Test",
  "done": false
}
```

**Step 3 — Stop the containers**

```bash
docker compose down
```

The `-v` option was intentionally not used. Therefore, the PostgreSQL volume remained intact.

**Step 4 — Start the containers again**

```bash
docker compose up -d
```

Both the Node.js application and PostgreSQL container were started again.

**Step 5 — Retrieve the tasks**

The following endpoint was called: `GET /tasks`

The previously created task was still present. The actual verification returned:

```
1  Learn Node.js
2  Learn Express
3  Build CRUD API
4  Docker Persistence Test
```

This proves that the data survived the application and PostgreSQL container restart.

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API information |
| GET | /health | Health check |
| GET | /tasks | Get all tasks |
| GET | /tasks/:id | Get task by ID |
| POST | /tasks | Create a task |
| PUT | /tasks/:id | Update a task |
| DELETE | /tasks/:id | Delete a task |

---

## API Documentation

### GET /

Returns basic API information.

**Request**
```
GET /
```

**Response**
```json
{
  "name": "Task API",
  "version": "1.0.0",
  "endpoints": [
    "/tasks"
  ]
}
```

### Health Check

```
GET /health
```

Checks whether the API is running.

**Response**
```json
{
  "status": "OK"
}
```

### Get All Tasks

```
GET /tasks
```

Returns all tasks.

**Example Response**
```json
[
  {
    "id": 1,
    "title": "Learn Node.js",
    "done": false
  },
  {
    "id": 2,
    "title": "Learn Express",
    "done": false
  }
]
```

### Get Task by ID

```
GET /tasks/:id
```

Returns a specific task.

**Request**
```
GET /tasks/1
```

**Example Response**
```json
{
  "id": 1,
  "title": "Learn Node.js",
  "done": false
}
```

**Not Found Response**
```json
{
  "error": "Task not found"
}
```

HTTP status: `404 Not Found`

### Create Task

```
POST /tasks
```

Creates a new task.

**Request Body**
```json
{
  "title": "Buy Milk"
}
```

**Success Response** — HTTP status: `201 Created`
```json
{
  "id": 4,
  "title": "Buy Milk",
  "done": false
}
```

**Validation**

The task title is required.

Invalid request:
```json
{
  "title": ""
}
```

Response:
```json
{
  "error": "Title is required"
}
```

HTTP status: `400 Bad Request`

### Update Task

```
PUT /tasks/:id
```

Updates an existing task.

**Request**
```
PUT /tasks/1
```

**Request Body**
```json
{
  "title": "Learn Express",
  "done": true
}
```

**Response**
```json
{
  "id": 1,
  "title": "Learn Express",
  "done": true
}
```

If the task does not exist:
```json
{
  "error": "Task not found"
}
```

HTTP status: `404 Not Found`

### Delete Task

```
DELETE /tasks/:id
```

Deletes an existing task.

**Request**
```
DELETE /tasks/1
```

**Success Response**: `204 No Content`

If the task does not exist:
```json
{
  "error": "Task not found"
}
```

HTTP status: `404 Not Found`

---

## Swagger UI

Interactive API documentation is available at:

```
http://localhost:3000/docs
```

Swagger UI provides:
- GET endpoints
- POST endpoint
- PUT endpoint
- DELETE endpoint
- Request body examples
- Response status codes
- Interactive API testing

The OpenAPI specification is stored in `openapi.json`.

---

## Project Structure

```
TASK-API/
│
├── repositories/
│   └── PostgresTaskRepository.js
│
├── services/
│   └── TaskService.js
│
├── .env.example
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── db.js
├── openapi.json
├── package.json
├── package-lock.json
├── README.md
├── schema.sql
└── server.js
```

### Important Files

| File | Purpose |
|---|---|
| server.js | Express application and API routes |
| TaskService.js | Application/business logic |
| PostgresTaskRepository.js | PostgreSQL database operations |
| db.js | PostgreSQL connection pool |
| schema.sql | Database table initialization |
| docker-compose.yml | Starts API and PostgreSQL |
| Dockerfile | Builds the Node.js application image |
| openapi.json | Swagger/OpenAPI specification |
| .env.example | Environment variable template |
| .gitignore | Files excluded from Git |

---

## Example SQL Queries

The PostgreSQL database can be queried using standard SQL.

**Get all tasks**
```sql
SELECT * FROM tasks;
```

**Get completed tasks**
```sql
SELECT * FROM tasks
WHERE done = TRUE;
```

**Count tasks**
```sql
SELECT COUNT(*) FROM tasks;
```

**Update a task**
```sql
UPDATE tasks
SET done = TRUE
WHERE id = 1;
```

**Delete completed tasks**
```sql
DELETE FROM tasks
WHERE done = TRUE;
```

---

## Testing

The application was tested using:
- PowerShell
- Web Browser
- Thunder Client
- Swagger UI
- Docker CLI
- Docker Compose
- REST API requests

The following endpoints were tested:

```
GET    /
GET    /health
GET    /tasks
GET    /tasks/:id
POST   /tasks
PUT    /tasks/:id
DELETE /tasks/:id
```

Docker services were verified using:

```bash
docker compose ps
```

Expected services: `task-api`, `task-api-postgres`. Both services should show a running status.

---

## Docker Verification

To verify that the application and PostgreSQL containers are running:

```bash
docker compose ps
```

Example:

```
NAME                SERVICE   STATUS
task-api            app       Up
task-api-postgres   db        Up
```

To view application logs:

```bash
docker compose logs app
```

To view PostgreSQL logs:

```bash
docker compose logs db
```

To stop the stack:

```bash
docker compose down
```

To rebuild and start the stack:

```bash
docker compose up --build
```

---

## Docker Volume Verification

To list Docker volumes:

```bash
docker volume ls
```

The Compose project creates a volume associated with `postgres_data`.

The volume stores PostgreSQL data independently from the PostgreSQL container.

---

## Screenshots

Screenshots can be stored inside `screenshots/`.

Recommended screenshots:

**Docker Compose Running** — `screenshots/docker-running.png`

Shows both `task-api` and `task-api-postgres` running successfully.

**GET /tasks** — `screenshots/get-tasks.png`

Shows tasks returned from PostgreSQL.

**POST /tasks** — `screenshots/post-task.png`

Shows successful task creation.

**Swagger UI** — `screenshots/swagger-ui.png`

Shows the interactive Swagger documentation.

**Persistence Test** — `screenshots/persistence-test.png`

Shows that "Docker Persistence Test" remained after:

```bash
docker compose down
docker compose up -d
```

---

## Git and Security

The following files should **not** be committed:
- `.env`
- `tasks.db`
- `node_modules/`

The `.gitignore` file should contain:

```
node_modules/
.env
tasks.db
```

The following files **should** be committed:
- `.env.example`
- `Dockerfile`
- `docker-compose.yml`
- `schema.sql`
- `server.js`
- `db.js`
- `repositories/`
- `services/`
- `openapi.json`
- `package.json`
- `package-lock.json`
- `README.md`

Before pushing changes, check:

```bash
git status
```

Make sure `.env` is not listed as a tracked or untracked file.

If `.env` was previously tracked by Git, remove it from Git tracking with:

```bash
git rm --cached .env
```

Then commit the changes.

---

## Git Commands

After updating the project:

```bash
git status
```

Add the changes:

```bash
git add .
```

Commit:

```bash
git commit -m "Migrate Task API to PostgreSQL with Docker"
```

Push:

```bash
git push
```

---

## Assignment Requirements

This project satisfies the following requirements:

- [x] PostgreSQL runs inside Docker
- [x] PostgreSQL uses a persistent Docker volume
- [x] Application and database start using Docker Compose
- [x] Database connection uses DATABASE_URL
- [x] .env is excluded from Git
- [x] .env.example is included
- [x] Database table is created using schema.sql
- [x] PostgreSQL repository implemented
- [x] Service layer implemented
- [x] API routes remain consistent
- [x] PostgreSQL replaced the previous SQLite storage
- [x] Data persistence verified after container restart
- [x] Swagger documentation available
- [x] CRUD operations implemented

---

## Persistence Proof

The persistence requirement was successfully demonstrated.

A task named "Docker Persistence Test" was created through the API.

The Docker Compose stack was then stopped:

```bash
docker compose down
```

The stack was restarted:

```bash
docker compose up -d
```

After restarting, the task was retrieved using `GET /tasks` and was still present in the database.

Therefore:

```
Create Task
     ↓
PostgreSQL
     ↓
docker compose down
     ↓
Container removed
     ↓
Docker Volume remains
     ↓
docker compose up -d
     ↓
PostgreSQL starts again
     ↓
Task still exists
```

This confirms persistent PostgreSQL storage using a Docker named volume.

---

## Future Improvements

Possible future improvements include:

- Redis caching
- Authentication and authorization
- Pagination
- Task filtering
- Automated unit and integration tests
- CI/CD pipeline
- Database migrations
- API rate limiting
- PostgreSQL query optimization
- Database indexing
- Monitoring and logging

---

## Author

**Mantu Kushali**

GitHub: https://github.com/mantukushali-cmyk

Repository: https://github.com/mantukushali-cmyk/TASK-API

---

## License

This project is developed for backend engineering practice using Node.js, Express.js, PostgreSQL, Docker, and Docker Compose.