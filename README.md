# Task Manager – End-to-End DevOps

A full-stack Task Manager application demonstrating an end-to-end DevOps workflow, from application development and containerization to automated CI/CD, Kubernetes deployment, and monitoring.

## Overview

Task Manager is a full-stack web application that allows users to manage their daily tasks. The project is designed to demonstrate how a web application can be developed, packaged, deployed, and monitored using modern DevOps tools and practices.

The application provides task management functionality through a React frontend and a Node.js/Express backend. Docker is used to containerize the application, Kubernetes manages the application workloads, GitHub Actions automates integration and image publishing, and Prometheus and Grafana provide monitoring and visualization.

## Objectives

- Build and containerize a full-stack application.
- Automate frontend and backend validation using GitHub Actions.
- Build and publish Docker images to GitHub Container Registry.
- Deploy and manage application workloads using Kubernetes.
- Use persistent storage for backend application data.
- Monitor application health and performance using Prometheus and Grafana.
- Explore Infrastructure as Code and configuration management using Terraform and Ansible.

## Key Features

### Application
- Create, view, update, and delete tasks.
- Mark tasks as completed or pending.
- React-based frontend.
- REST API powered by Node.js and Express.
- SQLite database for task storage.

### DevOps
- Separate Dockerfiles for frontend and backend.
- Multi-container local environment using Docker Compose.
- Kubernetes Deployments and Services.
- Kubernetes ConfigMap and PersistentVolumeClaim.
- Health and readiness probes.
- Automated CI checks using GitHub Actions.
- Docker image publishing to GHCR.
- Application metrics exposed through Prometheus.
- Grafana dashboard for monitoring.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript |
| Backend | Node.js, Express.js |
| Database | SQLite |
| Containerization | Docker, Docker Compose |
| Orchestration | Kubernetes, Minikube |
| CI/CD | GitHub Actions |
| Container Registry | GitHub Container Registry (GHCR) |
| Monitoring | Prometheus, Grafana |
| Infrastructure as Code | Terraform |
| Configuration Management | Ansible |
| Version Control | Git, GitHub |

## Architecture

```mermaid
flowchart TD
    A[Developer] --> B[GitHub Repository]
    B --> C[GitHub Actions]
    C --> D[Frontend CI]
    C --> E[Backend CI]
    D --> F[Docker Build and Push]
    E --> F
    F --> G[GitHub Container Registry]
    G --> H[Kubernetes Deployment]
    H --> I[Frontend Pod]
    H --> J[Backend Pod]
    I -->|API requests through Nginx| J
    J --> K[(Persistent SQLite Storage)]
    J --> L[Prometheus Metrics]
    L --> M[Prometheus]
    M --> N[Grafana Dashboard]
```

## Repository Structure

```text
Task_Manager/
├── .github/
│   └── workflows/
│       └── ci.yml
├── backend/
│   ├── src/
│   ├── database/
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   ├── nginx/
│   │   └── default.conf
│   ├── Dockerfile
│   └── package.json
├── k8s/
│   ├── backend-configmap.yaml
│   ├── backend-deployment.yaml
│   ├── backend-pvc.yaml
│   ├── backend-service.yaml
│   ├── frontend-deployment.yaml
│   ├── frontend-service.yaml
│   ├── monitoring-values.yaml
│   └── task-manager-servicemonitor.yaml
├── terraform/
├── ansible/
├── docs/
│   ├── architecture.md
│   ├── application.md
│   ├── docker.md
│   ├── kubernetes.md
│   ├── ci-cd.md
│   ├── monitoring.md
│   ├── terraform-ansible.md
│   └── troubleshooting.md
├── docker-compose.yml
└── README.md
```

## Prerequisites

Install the following tools before running the project:

- Node.js and npm
- Git
- Docker Desktop
- Kubernetes CLI (`kubectl`)
- Minikube
- Helm (for monitoring installation)
- Terraform (for infrastructure provisioning experiments)
- Ansible (available through Ubuntu WSL)

## Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Shrushti57/Task_Manager.git
cd Task_Manager
```

### 2. Start the backend

```bash
cd backend
npm install
npm start
```

The backend runs on port `5000`.

### 3. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Use the local URL printed by Vite in the terminal.

## Run with Docker Compose

From the project root:

```bash
docker compose up --build -d
```

Open:

```text
http://localhost:8080
```

Check running containers:

```bash
docker compose ps
```

Stop the application:

```bash
docker compose down
```

The named Docker volume preserves backend database files when containers are recreated.

## Kubernetes Deployment

The project has been deployed locally using Minikube.

Start Minikube:

```bash
minikube start
```

Apply Kubernetes manifests:

```bash
kubectl apply -f k8s/
```

Check the resources:

```bash
kubectl get pods
kubectl get deployments
kubectl get services
```

Access the frontend:

```text
http://localhost:30080
```

## CI/CD Pipeline

GitHub Actions automates the project's integration and container image publishing workflow.

The pipeline includes:

1. Checkout of the repository.
2. Frontend dependency installation.
3. Frontend linting and production build.
4. Backend dependency installation and JavaScript syntax validation.
5. Docker image build after the required CI jobs succeed.
6. Publishing frontend and backend images to GitHub Container Registry.

Images are published with `latest` and commit-specific tags.

See [CI/CD Documentation](docs/ci-cd.md).

## Monitoring

The project uses:

- **Prometheus** to collect application and infrastructure metrics.
- **Grafana** to visualize monitoring data.
- **prom-client** to expose Node.js and custom HTTP metrics.
- **ServiceMonitor** to configure Prometheus scraping of the backend service.

The backend exposes metrics at:

```text
/metrics
```

Grafana is accessed locally through port forwarding:

```bash
kubectl port-forward -n monitoring svc/monitoring-grafana 3000:80
```

Open `http://localhost:3000`.

See [Monitoring Documentation](docs/monitoring.md).

## Infrastructure as Code and Configuration Management

Terraform configuration was prepared to provision Azure infrastructure, including networking and a virtual machine. Azure deployment was paused because of an account MFA requirement.

Ansible was installed and used to explore configuration management through inventories, playbooks, variables, roles, templates, handlers, facts, conditionals, loops, error handling, and Ansible Vault.

A remote server setup was prepared, but a remote VM deployment has not been completed.

See [Terraform and Ansible Documentation](docs/terraform-ansible.md).

## Documentation

Detailed project documentation:

- [Architecture](docs/architecture.md)
- [Application](docs/application.md)
- [Docker](docs/docker.md)
- [Kubernetes](docs/kubernetes.md)
- [CI/CD](docs/ci-cd.md)
- [Monitoring](docs/monitoring.md)
- [Terraform and Ansible](docs/terraform-ansible.md)
- [Troubleshooting](docs/troubleshooting.md)

## Future Improvements

- Add automated backend unit and integration tests.
- Introduce persistent storage for Prometheus and Grafana.
- Configure alert rules and notification channels.
- Add automated deployment to a remotely accessible Kubernetes cluster.
- Complete cloud infrastructure provisioning.
- Add authentication and authorization if required by the application scope.

## Author

Developed as an end-to-end DevOps learning project.

GitHub: [Shrushti57](https://github.com/Shrushti57)

Repository: [Task_Manager](https://github.com/Shrushti57/Task_Manager)
