# Monitoring Documentation

## 1. Overview

Prometheus and Grafana are used to monitor the Task Manager application and Kubernetes environment.

Prometheus collects and stores metrics, while Grafana provides dashboards for visualizing those metrics.

The backend uses the `prom-client` library to expose application metrics.

## 2. Monitoring Architecture

```mermaid
flowchart TD
    APP[Task Manager Backend]
    APP --> METRICS[/metrics endpoint/]
    METRICS --> SM[ServiceMonitor]
    SM --> PROM[Prometheus]
    PROM --> GRAF[Grafana]
    GRAF --> DASH[Monitoring Dashboard]
```

## 3. Tools Used

| Tool | Responsibility |
|---|---|
| Prometheus | Metrics collection and storage |
| Grafana | Metrics visualization |
| prom-client | Node.js metrics instrumentation |
| ServiceMonitor | Prometheus target discovery configuration |
| kube-state-metrics | Kubernetes object-state metrics |
| Node Exporter | Node-level system metrics |

## 4. Install Monitoring Stack

Helm is used to install the Prometheus community monitoring stack.

Add the Helm repository:

```bash
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
```

Update repositories:

```bash
helm repo update
```

Create the monitoring namespace:

```bash
kubectl create namespace monitoring
```

Install the chart:

```bash
helm install monitoring prometheus-community/kube-prometheus-stack \
  -n monitoring \
  -f k8s/monitoring-values.yaml \
  --wait \
  --timeout 15m
```

If the release is already installed, update it using:

```bash
helm upgrade monitoring prometheus-community/kube-prometheus-stack \
  -n monitoring \
  -f k8s/monitoring-values.yaml \
  --wait \
  --timeout 15m
```

## 5. Backend Metrics

The backend uses `prom-client` to collect:

- Default Node.js process metrics.
- HTTP request counts.
- HTTP request durations.

The metrics endpoint is:

```text
/metrics
```

### Custom Metrics

#### HTTP Request Counter

```text
http_requests_total
```

Tracks the number of HTTP requests.

Labels:

- `method`
- `route`
- `status_code`

#### HTTP Request Duration Histogram

```text
http_request_duration_seconds
```

Measures HTTP request duration.

It provides histogram buckets, sum, and count values.

#### Default Runtime Metrics

The backend also exposes runtime metrics such as:

```text
nodejs_heap_size_used_bytes
```

These help observe Node.js memory usage.

## 6. ServiceMonitor

The ServiceMonitor configures Prometheus to scrape the backend Service.

Important configuration:

```yaml
spec:
  selector:
    matchLabels:
      app: task-manager-backend
  namespaceSelector:
    matchNames:
      - default
  endpoints:
    - port: metrics
      path: /metrics
      interval: 15s
```

The backend Service must have the matching label and a named port `metrics`.

Apply the ServiceMonitor:

```bash
kubectl apply -f k8s/task-manager-servicemonitor.yaml
```

Check it:

```bash
kubectl get servicemonitor -n default
```

## 7. Verify Prometheus Targets

Forward the Prometheus service:

```bash
kubectl port-forward -n monitoring \
  svc/monitoring-kube-prometheus-prometheus 9090:9090
```

Open:

```text
http://localhost:9090/targets
```

The backend target should show `UP` when scraping is successful.

## 8. PromQL Queries

### Check target availability

```promql
up
```

### Total HTTP requests

```promql
sum(http_requests_total)
```

### Request rate

```promql
sum(rate(http_requests_total[5m]))
```

### HTTP error rate

```promql
sum(rate(http_requests_total{status_code=~"4..|5.."}[5m]))
```

### Node.js heap memory

```promql
nodejs_heap_size_used_bytes
```

### Average HTTP request duration

```promql
rate(http_request_duration_seconds_sum[5m])
/
rate(http_request_duration_seconds_count[5m])
```

## 9. Grafana Dashboard

Forward the Grafana service:

```bash
kubectl port-forward -n monitoring svc/monitoring-grafana 3000:80
```

Open:

```text
http://localhost:3000
```

Sign in using the configured Grafana credentials.

The Prometheus data source is configured and was successfully tested.

### Dashboard Panels

The Task Manager dashboard includes:

1. Total HTTP Requests
2. API Requests Per Second
3. Average API Response Time
4. HTTP Errors Per Second
5. Node.js Heap Memory Usage

## 10. Monitoring Configuration

The monitoring Helm values configure:

- Grafana enabled.
- Prometheus enabled.
- Alertmanager enabled.
- Node Exporter enabled.
- kube-state-metrics enabled.
- Prometheus retention of 3 days.
- Resource requests and limits for monitoring components.

## 11. Storage Considerations

The current monitoring configuration does not enable persistent Grafana storage, and Prometheus uses temporary storage.

Therefore, monitoring data may be lost when the relevant Pods are recreated.

The configured Prometheus retention period is 3 days.

For a long-running production environment, persistent storage and an appropriate retention policy should be configured.

## 12. Stop Port Forwarding

Press:

```text
Ctrl + C
```

This stops the local port-forward process, not the monitoring services running inside Kubernetes.
