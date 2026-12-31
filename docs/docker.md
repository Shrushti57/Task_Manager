# Docker Documentation

## 1. Overview

Docker is used to package the Task Manager frontend and backend into separate containers.

Containerization makes the application easier to build and run consistently across environments.

## 2. Dockerfiles

The project contains separate Dockerfiles:

- `frontend/Dockerfile`
- `backend/Dockerfile`

## 3. Backend Docker Image

The backend Dockerfile:

1. Uses a Node.js 22 slim base image.
2. Sets `/app` as the working directory.
3. Copies package files.
4. Installs production dependencies using `npm ci --omit=dev`.
5. Copies backend source code.
6. Creates the database directory.
7. Runs the application as the non-root `node` user.
8. Exposes port `5000`.

Build the backend image:

```bash
docker build -t task-manager-backend:v1 ./backend
```

Run the backend container:

```bash
docker run -d \
  --name task-manager-backend \
  -p 5000:5000 \
  task-manager-backend:v1
```

## 4. Frontend Docker Image

The frontend uses a multi-stage Docker build.

### Build stage

- Uses Node.js Alpine.
- Installs dependencies.
- Copies frontend source.
- Runs the Vite production build.

### Runtime stage

- Uses Nginx Alpine.
- Copies the generated `dist` directory.
- Copies the custom Nginx configuration.
- Serves the frontend on port `80`.

Build the frontend image:

```bash
docker build -t task-manager-frontend:v1 ./frontend
```

## 5. Nginx Reverse Proxy

The Nginx configuration serves the React application and forwards API requests to the backend.

```nginx
location / {
    try_files $uri $uri/ /index.html;
}

location /api/ {
    proxy_pass http://task-manager-backend-service:5000/api/;
}
```

The backend hostname is resolved through the Docker Compose network or Kubernetes Service, depending on the environment.

## 6. Docker Compose

Docker Compose runs the frontend and backend together.

Start the application:

```bash
docker compose up --build -d
```

List containers:

```bash
docker compose ps
```

View logs:

```bash
docker compose logs
```

View backend logs:

```bash
docker compose logs backend
```

Stop containers:

```bash
docker compose down
```

Stop containers and remove Compose-managed volumes:

```bash
docker compose down -v
```

**Warning:** `-v` removes the named database volume and can delete persisted application data.

## 7. Docker Volumes

The backend uses a named volume mounted at:

```text
/app/database
```

This keeps database files outside the container's writable layer.

## 8. Docker Networks

Docker Compose creates a network for the application services.

The frontend container can communicate with the backend using the service network alias:

```text
task-manager-backend-service
```

## 9. Useful Docker Commands

```bash
docker images
docker ps
docker ps -a
docker logs task-manager-backend
docker stop task-manager-backend
docker rm task-manager-backend
docker image prune
```

## 10. Best Practices Used

- Separate images for frontend and backend.
- Multi-stage frontend build.
- Production-only backend dependency installation.
- Non-root backend container user.
- Database volume for persistence.
- `.dockerignore` files to exclude unnecessary build context.
