const express = require('express');
const morgan = require('morgan');
const tasksRouter = require('./routes/tasks');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(morgan('dev'));
app.use(express.json());
app.use('/api/tasks', tasksRouter);
app.use((req, res) => res.status(404).json({ error: 'Not Found' }));
app.use(errorHandler);
module.exports = app;
