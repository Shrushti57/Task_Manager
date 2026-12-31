# Kubernetes Documentation

## 1. Overview

Kubernetes is used to deploy and manage the Task Manager application containers.

The project was deployed locally using Minikube with Docker Desktop as the container driver.

## 2. Kubernetes Resources

| Resource | Purpose |
|---|---|
| Deployment | Manages frontend and backend Pods |
| Service | Provides stable network access |
| ConfigMap | Stores backend configuration |
| PersistentVolumeClaim | Requests persistent storage |
| Pod | Runs application containers |

## 3. Start Minikube

```bash
minikube start
```

Check cluster status:

```bash
minikube status
kubectl get nodes
```

## 4. Deploy the Application

Apply the Kubernetes manifests:

```bash
kubectl apply -f k8s/
```

Check Pods:

```bash
kubectl get pods
```

Check Deployments:

```bash
kubectl get deployments
```

Check Services:

```bash
kubectl get services
```

## 5. Backend Deployment

The backend Deployment:

- Runs the backend container.
- Uses the GHCR backend image.
- Reads environment configuration from a ConfigMap.
- Mounts a PersistentVolumeClaim at `/app/database`.
- Defines CPU and memory requests and limits.
- Uses liveness and readiness probes.

The backend listens on port `5000`.

## 6. Frontend Deployment

The frontend Deployment:

- Runs the frontend Nginx container.
- Uses the GHCR frontend image.
- Exposes container port `80`.
- Defines CPU and memory resource requests and limits.

## 7. Kubernetes Services

### Backend Service

The backend uses a ClusterIP Service:

```text
task-manager-backend-service
```

It exposes port `5000` internally to the cluster.

### Frontend Service

The frontend uses a NodePort Service.

The configured NodePort is:

```text
30080
```

Access the application locally:

```text
http://localhost:30080
```

## 8. ConfigMap

The backend ConfigMap stores non-sensitive configuration:

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: task-manager-backend-config
data:
  PORT: "5000"
  FRONTEND_URL: "http://localhost:30080"
```

## 9. Persistent Storage

The backend uses a PersistentVolumeClaim named:

```text
task-manager-data-pvc
```

The claim requests `1Gi` of storage with `ReadWriteOnce` access.

It is mounted inside the backend container at:

```text
/app/database
```

## 10. Health Probes

The backend Deployment uses:

- Liveness probe: `/health`
- Readiness probe: `/ready`

A liveness probe checks whether the container should be restarted.

A readiness probe checks whether the container should receive traffic.

## 11. Update an Application Image

For example, update the backend image:

```bash
kubectl set image deployment/task-manager-backend backend=ghcr.io/shrushti57/task-manager-backend:latest
```

Check rollout:

```bash
kubectl rollout status deployment/task-manager-backend
```

Check rollout history:

```bash
kubectl rollout history deployment/task-manager-backend
```

Rollback if required:

```bash
kubectl rollout undo deployment/task-manager-backend
```

## 12. Debugging Commands

```bash
kubectl get pods -o wide
kubectl describe pod <pod-name>
kubectl logs <pod-name>
kubectl get events --sort-by=.metadata.creationTimestamp
kubectl describe deployment task-manager-backend
```

## 13. Access Minikube Service

```bash
minikube service task-manager-frontend-service
```

Alternatively, access the configured NodePort:

```text
http://localhost:30080
```

## 14. Stop Minikube

Stop the local cluster:

```bash
minikube stop
```

Start it again later:

```bash
minikube start
```

Stopping Minikube does not delete the cluster configuration or its stored resources.
