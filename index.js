const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

let tasks = [
    { id: 1, title: 'Learn Node.js', completed: false},
    { id: 2, title: 'BUild Express API', completed: true },
    { id: 3, title: 'Deploy API', completed: false},
];


//middleware to parse JSON data 
app.use(express.json());


// GET all tasks
app.get('/tasks', (req, res) => {
    res.json(tasks);
});

// GET a single task by ID
app.get('/tasks/:id', (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id));
    if (!task) return res.status(404).send('Task not found.');
    res.json(task);
});

// POST create a new task
app.post('/tasks', (req, res) => {
    const newTask = {
        id: tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
        title: req.body.title,
        completed: false
    };
    if (!newTask.title) return res.status(400).send('Title is required.');
    tasks.push(newTask);
    res.status(201).json(newTask);
});

// PUT update a task
app.put('/tasks/:id', (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id));
    if (!task) return res.status(404).send('Task not found.');

    if (req.body.title) task.title = req.body.title;
    if (typeof req.body.completed === 'boolean') task.completed = req.body.completed;

    res.json(task);
});

// DELETE a task
app.delete('/tasks/:id', (req, res) => {
    const initialLength = tasks.length;
    tasks = tasks.filter(t => t.id !== parseInt(req.params.id));
    if (tasks.length === initialLength) return res.status(404).send('Task not found.');
    res.status(204).send(); // No Content
});

//Basic route 
app.get ('/', (req, res) => {
    res.send('Welcome to the Task Manager API!');
});

//Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});