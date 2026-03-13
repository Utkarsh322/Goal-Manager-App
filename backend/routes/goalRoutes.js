const express = require('express');
const router = express.Router();
const {
    getGoals,
    createGoal,
    updateGoal,
    deleteGoal,
    markGoalCompleted,
} = require('../controllers/goalController');

router.route('/').get(getGoals).post(createGoal);

router.route('/:id').put(updateGoal).delete(deleteGoal);

router.route('/:id/complete').patch(markGoalCompleted);

module.exports = router;
