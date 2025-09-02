// src/controllers/todoController.mjs
import Todo from '../Todos.mjs';

// Get all todos
export const getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get todo by ID
export const getTodoById = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.json(todo);
  } catch (err) {
    res.status(400).json({ error: 'Invalid id format' });
  }
};

// Create a new todo
export const createTodo = async (req, res) => {
  try {
    const { title, completed, details, priority, dueDate } = req.body;

    if (!title) return res.status(400).json({ error: 'title is required' });

    const todo = await Todo.create({
      title,
      completed: completed || false,
      details: details || '',
      priority: priority || 'Medium',
      dueDate: dueDate || null,
    });

    res.status(201).json(todo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Update a todo
export const updateTodo = async (req, res) => {
  try {
    const updates = {};
    if (req.body.title !== undefined) updates.title = req.body.title;
    if (req.body.completed !== undefined) updates.completed = req.body.completed;
    if (req.body.details !== undefined) updates.details = req.body.details;
    if (req.body.priority !== undefined) updates.priority = req.body.priority;
    if (req.body.dueDate !== undefined) updates.dueDate = req.body.dueDate;

    const todo = await Todo.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!todo) return res.status(404).json({ error: 'Todo not found' });

    res.json(todo);
  } catch (err) {
    res.status(400).json({ error: 'Invalid id or data' });
  }
};

// Delete a todo
export const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.status(204).end();
  } catch (err) {
    res.status(400).json({ error: 'Invalid id format' });
  }
};
