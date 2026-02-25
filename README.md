# Task Manager

A simple full-stack task management web app built to demonstrate practical skills across the backend, frontend, database, and DevOps layers.

## Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Backend    | Python, Flask (REST API)          |
| Frontend   | HTML, CSS, JavaScript (Fetch API) |
| Database   | SQLite (SQL)                      |
| DevOps     | Docker, Docker Compose, Jenkins   |

## Features

- Create, update, and delete tasks
- Track task status: `pending` → `in-progress` → `done`
- Filter tasks by status
- REST API with JSON responses
- Containerised with Docker

## Project Structure

```
task-manager/
├── app.py               # Flask app & REST API
├── requirements.txt
├── Dockerfile
├── docker-compose.yml
├── Jenkinsfile          # CI/CD pipeline
├── templates/
│   └── index.html
└── static/
    ├── style.css
    └── app.js
```

## REST API

| Method | Endpoint            | Description         |
|--------|---------------------|---------------------|
| GET    | `/api/tasks`        | List all tasks      |
| POST   | `/api/tasks`        | Create a task       |
| PUT    | `/api/tasks/<id>`   | Update task status  |
| DELETE | `/api/tasks/<id>`   | Delete a task       |

## Running Locally

```bash
pip install -r requirements.txt
python app.py
# → http://localhost:5000
```

## Running with Docker

```bash
docker compose up --build
# → http://localhost:5000
```

## CI/CD (Jenkins)

The `Jenkinsfile` defines a pipeline with four stages:

1. **Checkout** — pulls the latest source
2. **Install Dependencies** — installs Python packages
3. **Lint** — checks Python syntax
4. **Build Docker Image** — builds and tags the image
5. **Deploy** *(main branch only)* — runs `docker compose up -d`
