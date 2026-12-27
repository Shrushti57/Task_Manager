const { DatabaseSync } = require("node:sqlite");
const path = require("path");
const fs = require("fs");

// Database directory
const databaseDirectory = path.join(__dirname, "../../database");

// Create directory if it doesn't exist
if (!fs.existsSync(databaseDirectory)) {
    fs.mkdirSync(databaseDirectory, { recursive: true });
}

// Database file path
const databasePath = path.join(databaseDirectory, "tasks.db");

// Establish database connection
const db = new DatabaseSync(databasePath);

// Create tasks table
db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT DEFAULT '',
        completed INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`);

console.log("SQLite database connected successfully!");

module.exports = db;