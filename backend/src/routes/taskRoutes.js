const express = require("express");
const router = express.Router();
const db = require("../config/database");

// GET: Fetch all tasks
router.get("/", (req, res) => {
    try {
        const tasks = db.prepare(
            "SELECT * FROM tasks ORDER BY id DESC"
        ).all();

        res.json({
            success: true,
            data: tasks
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch tasks"
        });
    }
});

// GET: Fetch a single task
router.get("/:id", (req, res) => {
    try {
        const task = db.prepare(
            "SELECT * FROM tasks WHERE id = ?"
        ).get(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.json({
            success: true,
            data: task
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch task"
        });
    }
});

// POST: Create a task
router.post("/", (req, res) => {
    try {
        const { title, description = "" } = req.body;

        if (!title || typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Task title is required"
            });
        }

        const result = db.prepare(`
            INSERT INTO tasks (title, description)
            VALUES (?, ?)
        `).run(title.trim(), description);

        const newTask = db.prepare(
            "SELECT * FROM tasks WHERE id = ?"
        ).get(result.lastInsertRowid);

        res.status(201).json({
            success: true,
            data: newTask
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to create task"
        });
    }
});

// PUT: Update a task
router.put("/:id", (req, res) => {
    try {
        const { title, description, completed } = req.body;

        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Valid task title is required"
            });
        }

        if (typeof completed !== "boolean") {
            return res.status(400).json({
                success: false,
                message: "Completed must be true or false"
            });
        }

        const result = db.prepare(`
            UPDATE tasks
            SET title = ?, description = ?, completed = ?
            WHERE id = ?
        `).run(
            title.trim(),
            typeof description === "string" ? description : "",
            completed ? 1 : 0,
            req.params.id
        );

        if (result.changes === 0) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        const updatedTask = db.prepare(
            "SELECT * FROM tasks WHERE id = ?"
        ).get(req.params.id);

        res.json({
            success: true,
            data: updatedTask
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update task"
        });
    }
});

// DELETE: Delete a task
router.delete("/:id", (req, res) => {
    try {
        const result = db.prepare(
            "DELETE FROM tasks WHERE id = ?"
        ).run(req.params.id);

        if (result.changes === 0) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.json({
            success: true,
            message: "Task deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete task"
        });
    }
});

module.exports = router;