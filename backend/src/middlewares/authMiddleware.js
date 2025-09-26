// filepath: c:\Users\msi\Documents\travelbooking\backend\src\middlewares\authMiddleware.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers['authorization'] || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;
    if (!token) return res.status(401).json({ message: 'No token provided' });
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) return res.status(401).json({ message: 'Unauthorized' });
        
        req.userId = decoded.id;
        req.userRole = decoded.role;
        next();

        console.log('Authorization Header:', req.headers['authorization']);
        console.log('Decoded Token:', decoded);

    });
};

const roleMiddleware = (roles) => {
    return async (req, res, next) => {
        try {
            console.log('User ID from token:', req.userId);
            console.log('Allowed roles:', roles);

            const user = await User.findById(req.userId);
            if (!user) {
                console.log('User not found in the database');
                return res.status(403).json({ message: 'Access denied' });
            }

            console.log('User role:', user.role);

            if (!roles.includes(user.role)) {
                console.log('User role not allowed');
                return res.status(403).json({ message: 'Access denied' });
            }

            next();
        } catch (err) {
            console.error('Error in roleMiddleware:', err.message);
            return res.status(500).json({ message: err.message });
        }
    };
};

module.exports = { authMiddleware, roleMiddleware };