# Application Documentation

## 1. Overview

Task Manager is a full-stack application that allows users to manage tasks through a web interface.

The application follows a frontend-backend architecture. The frontend is built with React and Vite, while the backend uses Node.js and Express.

SQLite is used for task data storage.

## 2. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React |
| Build Tool | Vite |
| Backend | Node.js |
| Web Framework | Express.js |
| Database | SQLite |
| API Style | REST |
| Web Server | Nginx |

## 3. Application Features

- Create a task.
- View the task list.
- Update existing tasks.
- Delete tasks.
- Mark tasks as completed or pending.

## 4. Application Flow

1. The user interacts with the React interface.
2. The frontend sends an HTTP request to the backend API.
3. Express receives and processes the request.
4. The backend interacts with SQLite.
5. The API returns a response.
6. The frontend updates the displayed task information.

## 5. Backend API

The main task API resource is:

```text
/api/tasks
```

The application supports CRUD operations through REST endpoints.

| HTTP Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks` | Retrieve tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

The exact request body and response structure are defined in the backend route implementation.

## 6. Health Endpoints

| Endpoint | Purpose |
|---|---|
| `/health` | Checks application health |
| `/ready` | Checks whether the application is ready |
| `/metrics` | Exposes Prometheus metrics |

These endpoints are also used by Kubernetes probes and Prometheus monitoring.

## 7. Run the Backend

```bash
cd backend
npm install
npm start
```

The backend uses port `5000` by default.

## 8. Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

Vite displays the development URL after startup.

## 9. Production Build

Build the frontend:

```bash
cd frontend
npm run build
```

Vite generates production files in the `dist/` directory.

The frontend Dockerfile copies these files into an Nginx image.

## 10. Environment Configuration

The backend reads its configuration from environment variables.

| Variable | Purpose |
|---|---|
| `PORT` | Backend listening port |
| `FRONTEND_URL` | Configured frontend origin |

In Kubernetes, these values are provided through the backend ConfigMap.

Do not commit secrets, passwords, or private credentials to the repository.
