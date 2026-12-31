# CI/CD Documentation

## 1. Overview

GitHub Actions is used to automate the integration and container image publishing workflow for Task Manager.

The workflow is defined in:

```text
.github/workflows/ci.yml
```

It runs on pushes to the `main` branch and pull requests targeting `main`.

## 2. Continuous Integration

The CI workflow contains separate frontend and backend jobs.

### Frontend CI

The frontend job performs:

1. Checkout repository.
2. Set up Node.js 22.
3. Install dependencies using `npm ci`.
4. Run ESLint.
5. Create a production build using `npm run build`.

### Backend CI

The backend job performs:

1. Checkout repository.
2. Set up Node.js 22.
3. Install dependencies using `npm ci`.
4. Validate backend JavaScript syntax using `node --check src/server.js`.

## 3. Docker Image Build and Publishing

After the frontend and backend CI jobs succeed, the Docker image publishing job runs for pushes to `main`.

The workflow:

1. Sets up Docker Buildx.
2. Authenticates to GitHub Container Registry.
3. Builds the backend image.
4. Builds the frontend image.
5. Publishes both images to GHCR.

The registry is:

```text
ghcr.io
```

Images:

```text
ghcr.io/shrushti57/task-manager-backend
ghcr.io/shrushti57/task-manager-frontend
```

## 4. Image Tags

Images are published with:

- `latest` tag
- Commit-specific SHA tag

Example:

```text
ghcr.io/shrushti57/task-manager-backend:latest
ghcr.io/shrushti57/task-manager-backend:sha-<commit-sha>
```

Commit-specific tags help identify which source revision produced an image.

## 5. GitHub Actions Permissions

The workflow uses:

- `contents: read` to check out repository contents.
- `packages: write` to publish images to GHCR.

The `GITHUB_TOKEN` is used for registry authentication.

## 6. Deployment

The Kubernetes deployment workflow updates the application image and checks rollout completion.

Example command:

```powershell
kubectl rollout status deployment/task-manager-backend --timeout=180s
```

A successful rollout indicates that Kubernetes has completed the Deployment update and the required Pods are available.

The deployment environment must have access to the Kubernetes cluster and the required image registry credentials.

## 7. CI vs CD

### Continuous Integration

CI automatically validates changes through dependency installation, linting, builds, and syntax checks.

### Continuous Delivery

Continuous Delivery keeps changes ready for release, with deployment potentially requiring approval.

### Continuous Deployment

Continuous Deployment automatically deploys changes after the required pipeline checks succeed.

## 8. Troubleshooting

### CI job fails

Review the failed job logs in the GitHub Actions tab.

### GHCR authentication fails

Check the workflow's `packages: write` permission and registry login configuration.

### Image cannot be pulled

Check:

- Image name.
- Image tag.
- GHCR package visibility.
- Kubernetes image pull policy.
- Registry credentials if the package is private.

### Rollout times out

Run:

```powershell
kubectl get pods -o wide
kubectl describe deployment task-manager-backend
kubectl get events --sort-by=.metadata.creationTimestamp
```

Inspect the new Pod's status and events before restarting or deleting resources.
