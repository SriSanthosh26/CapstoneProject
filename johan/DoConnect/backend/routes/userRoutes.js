const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticate, authorize } = require('../middlewares/auth');

// Get all users (Admin only)
router.get('/', authenticate, authorize('admin'), userController.getAllUsers);

// Get user by ID
router.get('/:id', authenticate, userController.getUserById);

// Update user profile
router.put('/:id', authenticate, userController.updateUser);

// Deactivate user (Admin only)
router.delete('/:id', authenticate, authorize('admin'), userController.deactivateUser);

// Change password
router.post('/change-password', authenticate, userController.changePassword);

module.exports = router;
