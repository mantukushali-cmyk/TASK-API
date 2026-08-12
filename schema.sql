CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    done BOOLEAN NOT NULL DEFAULT FALSE
);

INSERT INTO tasks (title, done)
SELECT 'Learn Node.js', FALSE
WHERE NOT EXISTS (
    SELECT 1 FROM tasks WHERE title = 'Learn Node.js'
);

INSERT INTO tasks (title, done)
SELECT 'Learn Express', FALSE
WHERE NOT EXISTS (
    SELECT 1 FROM tasks WHERE title = 'Learn Express'
);

INSERT INTO tasks (title, done)
SELECT 'Build CRUD API', FALSE
WHERE NOT EXISTS (
    SELECT 1 FROM tasks WHERE title = 'Build CRUD API'
);