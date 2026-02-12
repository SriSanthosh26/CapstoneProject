const pool = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
    // Create a new user
    static async create(userData) {
        const { username, email, password, first_name, last_name, user_type } = userData;
        
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const query = `
            INSERT INTO users (username, email, password, first_name, last_name, user_type)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        
        const [result] = await pool.query(query, [
            username,
            email,
            hashedPassword,
            first_name,
            last_name,
            user_type || 'user'
        ]);
        
        return result;
    }

    // Find user by email
    static async findByEmail(email) {
        const query = 'SELECT * FROM users WHERE email = ?';
        const [rows] = await pool.query(query, [email]);
        return rows[0];
    }

    // Find user by username
    static async findByUsername(username) {
        const query = 'SELECT * FROM users WHERE username = ?';
        const [rows] = await pool.query(query, [username]);
        return rows[0];
    }

    // Find user by ID
    static async findById(id) {
        const query = 'SELECT id, username, email, first_name, last_name, bio, profile_picture, user_type, is_active, created_at FROM users WHERE id = ?';
        const [rows] = await pool.query(query, [id]);
        return rows[0];
    }

    // Get all users (admin)
    static async getAll(limit = 10, offset = 0) {
        const query = 'SELECT id, username, email, first_name, last_name, user_type, is_active, created_at FROM users LIMIT ? OFFSET ?';
        const [rows] = await pool.query(query, [limit, offset]);
        return rows;
    }

    // Update user
    static async update(id, userData) {
        const { first_name, last_name, bio, profile_picture } = userData;
        const query = `
            UPDATE users 
            SET first_name = ?, last_name = ?, bio = ?, profile_picture = ?
            WHERE id = ?
        `;
        const [result] = await pool.query(query, [first_name, last_name, bio, profile_picture, id]);
        return result;
    }

    // Deactivate user
    static async deactivate(id) {
        const query = 'UPDATE users SET is_active = FALSE WHERE id = ?';
        const [result] = await pool.query(query, [id]);
        return result;
    }

    // Verify password
    static async verifyPassword(plainPassword, hashedPassword) {
        return await bcrypt.compare(plainPassword, hashedPassword);
    }

    // Change password
    static async changePassword(id, newPassword) {
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        const query = 'UPDATE users SET password = ? WHERE id = ?';
        const [result] = await pool.query(query, [hashedPassword, id]);
        return result;
    }
}

module.exports = User;
