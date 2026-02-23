const bcrypt = require('bcrypt');
const db = require('../db');

exports.registerUser = async (req, res) => {
    const { username, email, password } = req.body;

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await db.query('INSERT INTO users (username, email, passwordHash) VALUES ($1, $2, $3) RETURNING *', [username, email, hashedPassword]);

        res.status(201).json({ message: 'User registered successfully', user });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'An error occurred during registration' });
    }
};