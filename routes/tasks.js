const express = require('express');
const { body, param, query } = require('express-validator');
const router = express.Router();
const controller = require('../controllers/tasksController');
const validate = require('../middleware/validateRequest');

router.get('/', [
  query('status').optional().isIn(['pending', 'in-progress', 'completed']),
  query('priority').optional().isIn(['low', 'medium', 'high']),
  query('sortBy').optional().isIn(['dueDate', 'createdAt'])
], validate, controller.getAll);

router.get('/:taskId', [param('taskId').isUUID()], validate, controller.getById);

router.post('/', [
  body('title').isString().isLength({ min: 1, max: 100 }),
  body('description').optional().isString().isLength({ max: 500 }),
  body('status').optional().isIn(['pending', 'in-progress', 'completed']),
  body('priority').optional().isIn(['low', 'medium', 'high']),
  body('dueDate').optional().isISO8601(),
  body('tags').optional().isArray()
], validate, controller.create);

router.patch('/:taskId', [
  param('taskId').isUUID(),
  body('title').optional().isString().isLength({ min: 1, max: 100 }),
  body('description').optional().isString().isLength({ max: 500 }),
  body('status').optional().isIn(['pending', 'in-progress', 'completed']),
  body('priority').optional().isIn(['low', 'medium', 'high']),
  body('dueDate').optional().isISO8601(),
  body('tags').optional().isArray()
], validate, controller.updatePartial);

router.put('/:taskId', [
  param('taskId').isUUID(),
  body('title').isString().isLength({ min: 1, max: 100 }),
  body('description').optional().isString().isLength({ max: 500 }),
  body('status').isIn(['pending', 'in-progress', 'completed']),
  body('priority').isIn(['low', 'medium', 'high']),
  body('dueDate').optional().isISO8601(),
  body('tags').optional().isArray()
], validate, controller.replace);

router.delete('/:taskId', [param('taskId').isUUID()], validate, controller.remove);

module.exports = router;
