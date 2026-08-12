require("dotenv").config();

const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./openapi.json");
const express = require("express");

const pool = require("./db");
const PostgresTaskRepository = require("./repositories/PostgresTaskRepository");
const TaskService = require("./services/TaskService");
const app = express();
const port = 3000;


const taskRepository = new PostgresTaskRepository(pool);
const taskService = new TaskService(taskRepository);


app.use(express.json());

// Home
app.get("/", (req, res) => {
    res.json({
        name: "Task API",
        version: "1.0.0",
        endpoints: ["/tasks"],
    });
});

// Health
app.get("/health", (req, res) => {
    res.json({ status: "OK" });
});

// GET all tasks
app.get("/tasks", async (req, res) => {
    try {
        const tasks = await taskService.getAllTasks();

        res.json(tasks);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET task by id
app.get("/tasks/:id", async (req, res) => {
    try {
        const task = await taskService.getTaskById(req.params.id);

        if (!task) {
            return res.status(404).json({
                error: "Task not found"
            });
        }

        res.json(task);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST
app.post("/tasks", async (req, res) => {
    try {
        const { title } = req.body;

        if (!title || title.trim() === "") {
            return res.status(400).json({
                error: "Title is required"
            });
        }

        const task = await taskService.createTask(title);

        res.status(201).json(task);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT
app.put("/tasks/:id", async (req, res) => {
    try {
        const { title, done } = req.body;

        const existingTask = await taskService.getTaskById(req.params.id);

        if (!existingTask) {
            return res.status(404).json({
                error: "Task not found"
            });
        }

        const newTitle =
            title !== undefined ? title : existingTask.title;

        const newDone =
            done !== undefined ? Boolean(done) : existingTask.done;

        const updatedTask = await taskService.updateTask(
            req.params.id,
            newTitle,
            newDone
        );

        res.json(updatedTask);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE
app.delete("/tasks/:id", async (req, res) => {
    try {
        const deleted = await taskService.deleteTask(req.params.id);

        if (!deleted) {
            return res.status(404).json({
                error: "Task not found"
            });
        }

        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Swagger
app.use(
    "/docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerDocument)
);

app.listen(port, () => {
    console.log(
        `Server is running on http://localhost:${port}`
    );
});