const Goal = require('../models/Goal');

// @desc    Get all goals
// @route   GET /api/goals
// @access  Public
const getGoals = async (req, res) => {
    try {
        const goals = await Goal.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, count: goals.length, data: goals });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

// @desc    Create a goal
// @route   POST /api/goals
// @access  Public
const createGoal = async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title || !description) {
            return res.status(400).json({ success: false, error: 'Please add a title and description' });
        }

        const goal = await Goal.create({ title, description });
        res.status(201).json({ success: true, data: goal });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

// @desc    Update a goal
// @route   PUT /api/goals/:id
// @access  Public
const updateGoal = async (req, res) => {
    try {
        const goal = await Goal.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        if (!goal) {
            return res.status(404).json({ success: false, error: 'Goal not found' });
        }

        res.status(200).json({ success: true, data: goal });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

// @desc    Delete a goal
// @route   DELETE /api/goals/:id
// @access  Public
const deleteGoal = async (req, res) => {
    try {
        const goal = await Goal.findByIdAndDelete(req.params.id);

        if (!goal) {
            return res.status(404).json({ success: false, error: 'Goal not found' });
        }

        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

// @desc    Mark goal as completed
// @route   PATCH /api/goals/:id/complete
// @access  Public
const markGoalCompleted = async (req, res) => {
    try {
        const goal = await Goal.findByIdAndUpdate(
            req.params.id,
            { status: 'completed' },
            { new: true }
        );

        if (!goal) {
            return res.status(404).json({ success: false, error: 'Goal not found' });
        }

        res.status(200).json({ success: true, data: goal });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

module.exports = {
    getGoals,
    createGoal,
    updateGoal,
    deleteGoal,
    markGoalCompleted,
};
