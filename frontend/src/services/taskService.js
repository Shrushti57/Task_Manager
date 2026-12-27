import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api",
});

// Fetch all tasks
export const getTasks = () => API.get("/tasks");

// Create a task
export const createTask = (task) => API.post("/tasks", task);

// Update a task
export const updateTask = (id, task) =>
    API.put(`/tasks/${id}`, task);

// Delete a task
export const deleteTask = (id) =>
    API.delete(`/tasks/${id}`);