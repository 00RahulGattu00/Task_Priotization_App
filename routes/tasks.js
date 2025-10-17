const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// GET - Display all tasks (Home page)
router.get('/', async (req, res) => {
    try {
        const { priority, status, sort } = req.query;
        let filter = {};
        
        // Apply filters
        if (priority) filter.priority = priority;
        if (status) filter.status = status;
        
        // Build sort query
        let sortQuery = {};
        if (sort === 'priority') {
            sortQuery = { priority: -1, dueDate: 1 };
        } else if (sort === 'dueDate') {
            sortQuery = { dueDate: 1 };
        } else {
            sortQuery = { createdAt: -1 };
        }
        
        const tasks = await Task.find(filter).sort(sortQuery);
        
        res.render('index', { 
            tasks,
            currentFilter: { priority, status, sort }
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Error retrieving tasks');
    }
});

// GET - New task form
router.get('/tasks/new', (req, res) => {
    res.render('edit', { 
        task: null,
        action: 'Add'
    });
});

// POST - Create new task
router.post('/tasks', async (req, res) => {
    try {
        const { title, description, priority, dueDate, status } = req.body;
        
        const task = new Task({
            title,
            description,
            priority,
            dueDate,
            status: status || 'Pending'
        });
        
        await task.save();
        res.redirect('/');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error creating task');
    }
});

// GET - Edit task form
router.get('/tasks/:id/edit', async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) {
            return res.status(404).send('Task not found');
        }
        
        res.render('edit', { 
            task,
            action: 'Edit'
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Error retrieving task');
    }
});

// PUT - Update task
router.put('/tasks/:id', async (req, res) => {
    try {
        const { title, description, priority, dueDate, status } = req.body;
        
        await Task.findByIdAndUpdate(req.params.id, {
            title,
            description,
            priority,
            dueDate,
            status
        });
        
        res.redirect('/');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error updating task');
    }
});

// DELETE - Delete a single task
router.delete('/tasks/:id', async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.id);
        res.redirect('/');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error deleting task');
    }
});

// PATCH - Toggle task completion
router.patch('/tasks/:id/toggle', async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ error: 'Task not found' });
        }
        
        await task.toggleComplete();
        res.json({ success: true, completed: task.completed });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error toggling task' });
    }
});

// POST - Batch delete tasks
router.post('/tasks/batch-delete', async (req, res) => {
    try {
        const { taskIds } = req.body;
        
        if (!taskIds || !Array.isArray(taskIds)) {
            return res.status(400).json({ error: 'Invalid task IDs' });
        }
        
        await Task.deleteMany({ _id: { $in: taskIds } });
        res.json({ success: true, deleted: taskIds.length });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error deleting tasks' });
    }
});

// POST - Batch update task status
router.post('/tasks/batch-update', async (req, res) => {
    try {
        const { taskIds, status } = req.body;
        
        if (!taskIds || !Array.isArray(taskIds) || !status) {
            return res.status(400).json({ error: 'Invalid request' });
        }
        
        await Task.updateMany(
            { _id: { $in: taskIds } },
            { status, completed: status === 'Completed' }
        );
        
        res.json({ success: true, updated: taskIds.length });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error updating tasks' });
    }
});

// GET - API endpoint for tasks (for real-time updates)
router.get('/api/tasks', async (req, res) => {
    try {
        const tasks = await Task.find().sort({ createdAt: -1 });
        res.json(tasks);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error retrieving tasks' });
    }
});

module.exports = router;
