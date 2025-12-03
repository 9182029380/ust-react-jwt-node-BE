const express = require('express');
const router = express.Router();
const {
    getTodos,
    getTodo,
    createTodo,
    updateTodo,
    toggleTodo,
    deleteTodo,
} = require('../controllers/todoController');
const { protect } = require('../middleware/auth');

// Protect all routes
router.use(protect);

router.route('/').get(getTodos).post(createTodo);

router.route('/:id').get(getTodo).put(updateTodo).patch(toggleTodo).delete(deleteTodo);

module.exports = router;