const { v4: uuidv4 } = require('uuid');

let tasks = [
  {
    taskId: 'b3a3b6b3-1111-4d13-9f4d-111111111111',
    title: 'Buy groceries',
    description: 'Milk, eggs, bread',
    status: 'pending',
    priority: 'medium',
    dueDate: '2025-11-10T12:00:00.000Z',
    tags: ['shopping', 'home'],
    createdAt: '2025-11-01T12:00:00.000Z',
    updatedAt: '2025-11-01T12:00:00.000Z'
  }
];

exports.getAll = (req, res, next) => {
  try {
    let result = [...tasks];
    const { status, priority, sortBy } = req.query;
    if (status) result = result.filter(t => t.status === status);
    if (priority) result = result.filter(t => t.priority === priority);
    if (sortBy === 'dueDate') result.sort((a, b) => (a.dueDate || '').localeCompare(b.dueDate || ''));
    else if (sortBy === 'createdAt') result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    res.json(result);
  } catch (err) { next(err); }
};

exports.getById = (req, res) => {
  const task = tasks.find(t => t.taskId === req.params.taskId);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
};

exports.create = (req, res) => {
  const { title, description, status = 'pending', priority = 'medium', dueDate, tags = [] } = req.body;
  if (tasks.some(t => t.title === title)) return res.status(409).json({ error: 'Task with same title already exists' });
  const now = new Date().toISOString();
  const task = { taskId: uuidv4(), title, description: description || '', status, priority, dueDate: dueDate || null, tags, createdAt: now, updatedAt: now };
  tasks.push(task);
  res.status(201).json(task);
};

exports.updatePartial = (req, res) => {
  const index = tasks.findIndex(t => t.taskId === req.params.taskId);
  if (index === -1) return res.status(404).json({ error: 'Task not found' });
  tasks[index] = { ...tasks[index], ...req.body, updatedAt: new Date().toISOString() };
  res.json(tasks[index]);
};

exports.replace = (req, res) => {
  const index = tasks.findIndex(t => t.taskId === req.params.taskId);
  if (index === -1) return res.status(404).json({ error: 'Task not found' });
  const { title, description = '', status, priority, dueDate = null, tags = [] } = req.body;
  const now = new Date().toISOString();
  const replaced = { taskId: req.params.taskId, title, description, status, priority, dueDate, tags, createdAt: tasks[index].createdAt || now, updatedAt: now };
  tasks[index] = replaced;
  res.json(replaced);
};

exports.remove = (req, res) => {
  const index = tasks.findIndex(t => t.taskId === req.params.taskId);
  if (index === -1) return res.status(404).json({ error: 'Task not found' });
  tasks.splice(index, 1);
  res.status(204).send();
};
