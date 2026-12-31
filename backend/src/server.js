require("dotenv").config();
const express = require("express");
const cors = require("cors");
const client = require("prom-client");

// Initialize database
const db = require("./config/database");

const taskRoutes = require("./routes/taskRoutes");

const app = express();

// ------------------------------------
// PROMETHEUS CONFIGURATION
// ------------------------------------

const register = new client.Registry();

// Collect default Node.js metrics
client.collectDefaultMetrics({
    register,
});

// Count HTTP requests
const httpRequestsTotal = new client.Counter({
    name: "http_requests_total",
    help: "Total number of HTTP requests",
    labelNames: ["method", "route", "status_code"],
    registers: [register],
});

// Measure HTTP request duration
const httpRequestDuration = new client.Histogram({
    name: "http_request_duration_seconds",
    help: "Duration of HTTP requests in seconds",
    labelNames: ["method", "route", "status_code"],
    buckets: [0.1, 0.3, 0.5, 1, 2, 5],
    registers: [register],
});

// Expose metrics to Prometheus
app.get("/metrics", async (req, res) => {
    res.set("Content-Type", register.contentType);
    res.end(await register.metrics());
});

// ------------------------------------
// APPLICATION MIDDLEWARE
// ------------------------------------

app.use(cors({
    origin: process.env.FRONTEND_URL
}));

app.use(express.json());

// Record HTTP request metrics
app.use((req, res, next) => {
    const startTime = process.hrtime.bigint();

    res.on("finish", () => {
        const duration = Number(
            process.hrtime.bigint() - startTime
        ) / 1e9;

        // Use registered Express route instead of raw URL
        const route = req.route
            ? req.baseUrl + req.route.path
            : "unmatched";

        const labels = {
            method: req.method,
            route,
            status_code: String(res.statusCode),
        };

        httpRequestsTotal.inc(labels);
        httpRequestDuration.observe(labels, duration);
    });

    next();
});

// ------------------------------------
// APPLICATION ROUTES
// ------------------------------------

app.get("/health", (req, res) => {
    res.json({
        success: true,
        message: "Task Manager API is running"
    });
});

app.get("/ready", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Task Manager API is ready"
    });
});

app.use("/api/tasks", taskRoutes);

// ------------------------------------
// START SERVER
// ------------------------------------

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
