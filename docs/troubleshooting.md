# Troubleshooting Guide

This document records common issues encountered while developing, containerizing, deploying, and monitoring the Task Manager application.

## 1. Docker Issues

### Docker daemon is not running

**Possible cause:** Docker Desktop is not running.

**Solution:**

1. Start Docker Desktop.
2. Wait until the Docker engine is ready.
3. Verify:

```bash
docker version
docker ps
```

### Docker build fails

**Possible causes:**

- Incorrect Dockerfile path.
- Missing package files.
- Dependency installation errors.
- Incorrect build context.

**Solution:**

Run the build command from the project root:

```bash
docker build -t task-manager-backend:v1 ./backend
```

Check the Dockerfile and `.dockerignore` configuration.

### Container cannot connect to backend

**Possible cause:** Incorrect backend hostname or port.

**Solution:**

Check the Docker Compose network and Nginx upstream configuration.

```bash
docker compose ps
docker compose logs backend
docker compose logs frontend
```

## 2. Kubernetes Issues

### Pod is in CrashLoopBackOff

**Possible cause:** Application startup failure or missing configuration.

**Solution:**

```bash
kubectl logs <pod-name>
kubectl describe pod <pod-name>
```

Check environment variables, application startup commands, and database configuration.

### ErrImageNeverPull

**Cause:** Kubernetes was configured with `imagePullPolicy: Never`, but the requested image was not available in the Minikube node's local image store.

**Solution:**

For registry-based images:

```powershell
kubectl patch deployment task-manager-backend -p '{"spec":{"template":{"spec":{"containers":[{"name":"backend","imagePullPolicy":"Always"}]}}}}'
```

Alternatively, load a locally built image into Minikube and configure the Deployment to use it with `Never`.

### ImagePullBackOff

**Possible causes:**

- Incorrect image name or tag.
- Private GHCR package without registry credentials.
- Registry access failure.

**Solution:**

```bash
kubectl describe pod <pod-name>
```

Verify the image reference and configure an appropriate Kubernetes image pull secret if the package is private.

### Deployment rollout timeout

**Possible cause:** The new Pod has not become ready or the old Pod cannot terminate.

**Solution:**

```bash
kubectl get pods -o wide
kubectl describe deployment task-manager-backend
kubectl get events --sort-by=.metadata.creationTimestamp
kubectl rollout status deployment/task-manager-backend --timeout=180s
```

Inspect the new Pod's status before making further changes.

### Frontend cannot resolve backend Service

**Possible cause:** Incorrect Kubernetes Service name or missing Service endpoint.

**Solution:**

```bash
kubectl get services
kubectl get endpoints task-manager-backend-service
kubectl get pods
```

Check that the frontend Nginx upstream hostname matches the backend Service name.

### Database connection or persistence problem

**Possible cause:** Incorrect database path or PVC mount.

**Solution:**

```bash
kubectl get pvc
kubectl describe pvc task-manager-data-pvc
kubectl describe pod <backend-pod-name>
```

Verify that the database directory is mounted at `/app/database`.

## 3. GitHub Actions Issues

### Frontend lint fails

**Possible cause:** ESLint detected code-quality issues.

**Solution:**

Run locally:

```bash
cd frontend
npm run lint
```

Fix the reported errors and push the changes.

### Frontend build fails

**Solution:**

```bash
cd frontend
npm ci
npm run build
```

Inspect the build error and correct the source or dependency configuration.

### Backend syntax check fails

**Solution:**

```bash
cd backend
node --check src/server.js
```

Fix syntax errors before pushing.

### GHCR publishing fails

**Possible cause:** Missing package permissions or authentication configuration.

**Solution:**

Check:

- GitHub Actions workflow permissions.
- `packages: write`.
- GHCR login step.
- Image naming and tags.

## 4. Prometheus Issues

### Backend target is DOWN

**Possible causes:**

- Backend Pod is unavailable.
- Service selector does not match Pod labels.
- Service port is not named `metrics`.
- ServiceMonitor selector is incorrect.
- Metrics endpoint is not responding.

**Solution:**

```bash
kubectl get pods
kubectl get svc task-manager-backend-service
kubectl get endpoints task-manager-backend-service
kubectl get servicemonitor -n default
```

Test the metrics endpoint using port forwarding:

```bash
kubectl port-forward svc/task-manager-backend-service 5000:5000
```

Then open:

```text
http://localhost:5000/metrics
```

### ServiceMonitor is not discovered

Check:

- ServiceMonitor labels.
- Prometheus ServiceMonitor selector.
- Service labels.
- Namespace selection.
- Named Service port.

## 5. Grafana Issues

### Grafana is not accessible

Start port forwarding:

```bash
kubectl port-forward -n monitoring svc/monitoring-grafana 3000:80
```

Open:

```text
http://localhost:3000
```

### Dashboard displays no data

Check:

1. Prometheus is running.
2. Prometheus target is UP.
3. Grafana Prometheus data source is configured.
4. PromQL query is valid.
5. The selected dashboard time range contains data.

## 6. Terraform and Azure Issues

### Terraform provider initialization fails

Run:

```bash
terraform init
```

Check the provider configuration and network access.

### Azure deployment blocked by MFA

The Azure account required MFA reauthentication during resource management.

**Solution:**

Reauthenticate through Azure CLI when continuing the deployment:

```bash
az login
az account show
```

Then review the plan again:

```bash
terraform plan
```

Do not assume resources were provisioned unless Terraform apply completes successfully.

## 7. Ansible Issues

### SSH connection fails

**Possible causes:**

- Incorrect host address.
- Incorrect SSH username.
- Missing or inaccessible private key.
- SSH connectivity issue.

**Solution:**

Verify the inventory and SSH configuration without exposing private key contents.

### Ansible cannot find a role

Set the roles path:

```bash
ANSIBLE_ROLES_PATH=./roles ansible-playbook \
  -i inventory/hosts.ini \
  playbooks/site.yml
```

### Vault password error

Ensure the correct Vault password is supplied:

```bash
ansible-playbook -i inventory/hosts.ini \
  playbooks/vault-demo.yml --ask-vault-pass
```

## 8. General Debugging Commands

### Docker

```bash
docker ps -a
docker images
docker logs <container-name>
docker compose logs
```

### Kubernetes

```bash
kubectl get all
kubectl get pods -o wide
kubectl describe pod <pod-name>
kubectl logs <pod-name>
kubectl get events --sort-by=.metadata.creationTimestamp
```

### Git

```bash
git status
git log --oneline
git diff
```

### Minikube

```bash
minikube status
minikube logs
minikube dashboard
```

## 9. Troubleshooting Best Practices

- Read error messages carefully before changing configuration.
- Check application logs first.
- Inspect Kubernetes events when a Pod fails.
- Verify image names and tags.
- Validate YAML files before applying them.
- Avoid deleting persistent storage when troubleshooting.
- Never expose credentials, tokens, or private keys in logs or screenshots.
- Make one change at a time and verify the result.
