const User = require('../models/User');

// Get all users (Admin)
exports.getAllUsers = async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 10;
        const offset = parseInt(req.query.offset) || 0;

        const users = await User.getAll(limit, offset);
        res.json({ users });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch users' });
    }
};

// Get user by ID
exports.getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch user' });
    }
};

// Update user profile
exports.updateUser = async (req, res) => {
    try {
        // Only allow users to update their own profile
        if (req.user.id != req.params.id && req.user.user_type !== 'admin') {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        const result = await User.update(req.params.id, req.body);
        res.json({ message: 'User updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to update user' });
    }
};

// Deactivate user (Admin)
exports.deactivateUser = async (req, res) => {
    try {
        const result = await User.deactivate(req.params.id);
        res.json({ message: 'User deactivated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to deactivate user' });
    }
};

// Change password
exports.changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({ error: 'Current password and new password are required' });
        }

        const user = await User.findById(req.user.id);
        const isPasswordValid = await User.verifyPassword(currentPassword, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Current password is incorrect' });
        }

        await User.changePassword(req.user.id, newPassword);
        res.json({ message: 'Password changed successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to change password' });
    }
};
