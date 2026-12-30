require("dotenv").config();
const express = require("express");
const cors = require("cors");

// Initialize database
const db = require("./config/database");

const taskRoutes = require("./routes/taskRoutes");

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL
}));

app.use(express.json());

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

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});