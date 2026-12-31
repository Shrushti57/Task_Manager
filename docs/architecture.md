# System Architecture

## 1. Introduction

Task Manager is a full-stack web application with a DevOps architecture covering development, containerization, CI/CD, orchestration, and monitoring.

The system is divided into the following layers:

1. Application layer
2. Containerization layer
3. CI/CD layer
4. Container registry
5. Orchestration layer
6. Monitoring layer
7. Infrastructure automation layer

## 2. High-Level Architecture

```mermaid
flowchart TB
    DEV[Developer] --> GIT[Git and GitHub]
    GIT --> CI[GitHub Actions]
    CI --> FCI[Frontend CI]
    CI --> BCI[Backend CI]
    FCI --> BUILD[Docker Image Build]
    BCI --> BUILD
    BUILD --> REG[GitHub Container Registry]
    REG --> K8S[Kubernetes on Minikube]
    K8S --> FE[Frontend Deployment]
    K8S --> BE[Backend Deployment]
    FE -->|Nginx reverse proxy| BE
    BE --> DB[(SQLite database on PVC)]
    BE --> METRICS[/metrics endpoint/]
    METRICS --> PROM[Prometheus]
    PROM --> GRAF[Grafana]
```

## 3. Application Architecture

### Frontend

- Built using React and Vite.
- Provides the user interface for task operations.
- Sends HTTP requests to backend REST APIs.
- Nginx serves the production frontend build.
- Nginx forwards `/api/` requests to the backend service.

### Backend

- Built using Node.js and Express.
- Exposes REST APIs for task management.
- Uses SQLite for storing tasks.
- Provides `/health` and `/ready` endpoints.
- Exposes Prometheus metrics through `/metrics`.

### Database

- SQLite is used as the application database.
- In Kubernetes, the backend database directory is mounted on a PersistentVolumeClaim.
- In Docker Compose, a named volume is used for database persistence.

## 4. Containerization Architecture

The frontend and backend are packaged into separate Docker images.

- The frontend uses a multi-stage Docker build.
- The backend uses a Node.js runtime image.
- Docker Compose connects both containers through a shared network.
- A named volume stores backend database data.

## 5. CI/CD Architecture

GitHub Actions automates:

- Frontend linting and build validation.
- Backend dependency installation and syntax validation.
- Docker image creation.
- Publishing images to GHCR.

The Kubernetes deployment workflow uses the published image and checks rollout completion.

## 6. Kubernetes Architecture

The Kubernetes environment includes:

- Frontend Deployment and NodePort Service.
- Backend Deployment and ClusterIP Service.
- ConfigMap for backend environment configuration.
- PersistentVolumeClaim for SQLite storage.
- Liveness and readiness probes.
- Resource requests and limits.

The frontend communicates with the backend through the Kubernetes Service.

## 7. Monitoring Architecture

The backend exposes application metrics using `prom-client`.

Prometheus discovers the backend Service through a ServiceMonitor and scrapes the `/metrics` endpoint every 15 seconds.

Grafana uses Prometheus as its data source to display application and runtime metrics.

The monitoring stack also collects Kubernetes and node-level metrics through its installed components.

## 8. Infrastructure Automation

Terraform is used to define Azure infrastructure resources.

Ansible is used to automate configuration-management tasks through inventories, playbooks, roles, and templates.

The cloud provisioning stage is prepared but not completed.

## 9. Design Benefits

- Separation of frontend and backend responsibilities.
- Reproducible application packaging.
- Automated validation and image publishing.
- Kubernetes-based workload management.
- Persistent application data storage.
- Centralized metrics collection and visualization.
- Infrastructure and configuration automation practices.
