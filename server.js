const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./openapi.json");
const express = require("express");
const db = require("./db");

const app = express();
const port = 3000;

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
app.get("/tasks", (req, res) => {
    db.all("SELECT * FROM tasks", [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        const tasks = rows.map(task => ({
            id: task.id,
            title: task.title,
            done: Boolean(task.done)
        }));

        res.json(tasks);
    });
});

// GET task by id
app.get("/tasks/:id", (req, res) => {

    db.get(
        "SELECT * FROM tasks WHERE id = ?",
        [req.params.id],
        (err, row) => {

            if (err)
                return res.status(500).json({ error: err.message });

            if (!row)
                return res.status(404).json({ error: "Task not found" });

            row.done = Boolean(row.done);

            res.json(row);
        }
    );
});

// POST
app.post("/tasks", (req, res) => {

    const { title } = req.body;

    if (!title || title.trim() === "") {
        return res.status(400).json({
            error: "Title is required"
        });
    }

    db.run(
        "INSERT INTO tasks(title,done) VALUES(?,?)",
        [title, 0],
        function (err) {

            if (err)
                return res.status(500).json({ error: err.message });

            db.get(
                "SELECT * FROM tasks WHERE id=?",
                [this.lastID],
                (err, row) => {

                    row.done = Boolean(row.done);

                    res.status(201).json(row);
                }
            );
        }
    );

});

// PUT
app.put("/tasks/:id", (req, res) => {

    const { title, done } = req.body;

    db.get(
        "SELECT * FROM tasks WHERE id=?",
        [req.params.id],
        (err, task) => {

            if (!task)
                return res.status(404).json({
                    error: "Task not found"
                });

            const newTitle =
                title !== undefined ? title : task.title;

            const newDone =
                done !== undefined ? (done ? 1 : 0) : task.done;

            db.run(
                "UPDATE tasks SET title=?, done=? WHERE id=?",
                [newTitle, newDone, req.params.id],
                function (err) {

                    db.get(
                        "SELECT * FROM tasks WHERE id=?",
                        [req.params.id],
                        (err, row) => {

                            row.done = Boolean(row.done);

                            res.json(row);

                        }
                    );

                }
            );

        }
    );

});

// DELETE
app.delete("/tasks/:id", (req, res) => {

    db.run(
        "DELETE FROM tasks WHERE id=?",
        [req.params.id],
        function (err) {

            if (this.changes === 0) {
                return res.status(404).json({
                    error: "Task not found"
                });
            }

            res.status(204).send();

        }
    );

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