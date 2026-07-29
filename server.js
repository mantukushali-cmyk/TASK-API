const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./openapi.json");
const express = require('express');
const app = express();
const port = 3000;
app.use(express.json());
const tasks = [
    {id: 1, title: "Learn Node.js", done: false},
    {id: 2, title: "Learn Express", done: false},
    {id: 3, title: "Build CRUD API", done: false},
];

app.get("/" , (req, res) => {
    res.json({
        name: "Task API",
        version: "1.0.0",
        endpoints: ["/tasks"],
    });
});
app.get("/health", (req, res) => {
    res.json({
        status: "OK", 
    });
});
app.get("/tasks", (req, res) => {
    res.json(tasks);
});
app.get("/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const task = tasks.find(t => t.id === id);
    if(!task){
        return res.status(404).json({error: `Task  ${id} not found`});
    }
    res.json(task);
});
//stage3: post/tasks(create task with validation)
app.post("/tasks", (req, res) => {
    const { title, done } = req.body;
    if (!title) {
        return res.status(400).json({ error: "Title is required" });
    }
    const newTask = {
        id: tasks.length + 1,
        title,
        done: done || false
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});
//stage4: put/tasks/:id(update task with validation)
// Stage 4: PUT /tasks/:id (update task with validation)
app.put("/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({
            error: `Task ${id} not found`
        });
    }

    const { title, done } = req.body;

    if (
        (title !== undefined && title.trim() === "") ||
        (done !== undefined && typeof done !== "boolean")
    ) {
        return res.status(400).json({
            error: "Invalid input"
        });
    }

    if (title !== undefined) task.title = title;
    if (done !== undefined) task.done = done;

    res.json(task);
});
//stage 4: delete/tasks/:id(delete task)
app.delete("/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const taskIndex = tasks.findIndex(t => t.id === id);
    if (taskIndex === -1) {
        return res.status(404).json({ error: `Task ${id} not found` });
    }
    tasks.splice(taskIndex, 1);
    
    res.status(204).send();
});
//stage 5: swagger-ui-express
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});