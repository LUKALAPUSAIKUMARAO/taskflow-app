const express = require('express');
const router = express.Router();
const Task = require('../models/taskModel');

// GET all tasks
router.get('/', async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// CREATE task
router.post('/', async (req, res) => {
  const { title } = req.body;

  const task = new Task({ title });
  const createdTask = await task.save();

  res.status(201).json(createdTask);
});

// UPDATE task
router.put('/:id', async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (task) {
    task.completed = !task.completed;
    const updatedTask = await task.save();
    res.json(updatedTask);
  } else {
    res.status(404).json({ message: 'Task not found' });
  }
});

// DELETE task
router.delete('/:id', async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (task) {
    await task.deleteOne();
    res.json({ message: 'Task removed' });
  } else {
    res.status(404).json({ message: 'Task not found' });
  }
});

module.exports = router;
