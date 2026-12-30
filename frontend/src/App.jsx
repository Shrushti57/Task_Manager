import "./App.css";
import { useEffect, useState } from "react";
import {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
} from "./services/taskService";

function App() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [message, setMessage] = useState("");

    // Fetch tasks from backend
    const loadTasks = async () => {
        try {
            const response = await getTasks();
            setTasks(response.data.data);
        } catch (error) {
            console.error("Failed to fetch tasks:", error);
            setMessage("Unable to load tasks.");
        }
    };

    useEffect(() => {
        let ignore = false;

        getTasks()
            .then((response) => {
                if (!ignore) {
                    setTasks(response.data.data);
                }
            })
            .catch((error) => {
                if (!ignore) {
                    console.error("Failed to fetch tasks:", error);
                    setMessage("Unable to load tasks.");
                }
            });

        return () => {
            ignore = true;
        };
    }, []);

    // Create or update a task
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim()) return;

        try {
            if (editingId !== null) {
                const existingTask = tasks.find(
                    (task) => task.id === editingId
                );

                await updateTask(editingId, {
                    title,
                    description,
                    completed: Boolean(existingTask.completed),
                });

                setMessage("Task updated successfully!");
            } else {
                await createTask({ title, description });
                setMessage("Task created successfully!");
            }

            setTitle("");
            setDescription("");
            setEditingId(null);
            await loadTasks();
        } catch (error) {
            console.error("Failed to save task:", error);
            setMessage("Unable to save task.");
        }
    };

    // Start editing a task
    const handleEdit = (task) => {
        setEditingId(task.id);
        setTitle(task.title);
        setDescription(task.description);
        setMessage("");
    };

    // Toggle completion status
    const handleToggle = async (task) => {
        try {
            await updateTask(task.id, {
                title: task.title,
                description: task.description,
                completed: !task.completed,
            });

            await loadTasks();
        } catch (error) {
            console.error("Failed to update task:", error);
            setMessage("Unable to update task status.");
        }
    };

    // Delete a task
    const handleDelete = async (id) => {
        try {
            await deleteTask(id);
            setMessage("Task deleted successfully!");
            await loadTasks();
        } catch (error) {
            console.error("Failed to delete task:", error);
            setMessage("Unable to delete task.");
        }
    };

    const cancelEdit = () => {
        setEditingId(null);
        setTitle("");
        setDescription("");
    };

    return (
        <div className="container">
            <h1>Task Manager</h1>
            <p>Manage your daily tasks efficiently.</p>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <textarea
                    placeholder="Enter task description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <button type="submit">
                    {editingId !== null ? "Update Task" : "Add Task"}
                </button>

                {editingId !== null && (
                    <button type="button" onClick={cancelEdit}>
                        Cancel
                    </button>
                )}
            </form>

            {message && <p>{message}</p>}

            <h2>My Tasks ({tasks.length})</h2>

            {tasks.length === 0 ? (
                <p>No tasks available. Add your first task!</p>
            ) : (
                tasks.map((task) => (
                    <div className="task" key={task.id}>
                        <input
                            type="checkbox"
                            checked={Boolean(task.completed)}
                            onChange={() => handleToggle(task)}
                        />

                        <div>
                            <h3
                                style={{
                                    textDecoration: task.completed
                                        ? "line-through"
                                        : "none",
                                }}
                            >
                                {task.title}
                            </h3>

                            <p>{task.description}</p>
                            <small>
                                {task.completed ? "Completed" : "Pending"}
                            </small>
                        </div>

                        <button onClick={() => handleEdit(task)}>
                            Edit
                        </button>

                        <button onClick={() => handleDelete(task.id)}>
                            Delete
                        </button>
                    </div>
                ))
            )}
        </div>
    );
}

export default App;
