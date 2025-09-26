const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();
const userController = require('../controllers/userController');
const { authMiddleware, roleMiddleware } = require('../middlewares/authMiddleware');
const { validate } = require('../middlewares/validate');

// User registration (public)
router.post('/register', validate({
    name: { in: 'body', rules: ['required', 'string'] },
    email: { in: 'body', rules: ['required', 'email'] },
    password: { in: 'body', rules: ['required', 'string'] },
    phone: { in: 'body', rules: ['required', 'string'] },
    role: { in: 'body', rules: [{ enum: ['user', 'admin'] }] },
}), userController.register);

// User login (public)
router.post('/login', validate({
    email: { in: 'body', rules: ['required', 'email'] },
    password: { in: 'body', rules: ['required', 'string'] },
}), userController.login);

// Get user profile (user only)
router.get('/profile', authMiddleware, roleMiddleware(['user','admin']), userController.getProfile);

// Update user profile (user only)
router.put('/profile', authMiddleware, roleMiddleware(['user','admin']), validate({
    name: { in: 'body', rules: ['string'] },
    email: { in: 'body', rules: ['email'] },
    phone: { in: 'body', rules: ['string'] },
}), userController.updateProfile);

// Change password
router.post('/change-password', authMiddleware, roleMiddleware(['user','admin']), validate({
    oldPassword: { in: 'body', rules: ['required', 'string'] },
    newPassword: { in: 'body', rules: ['required', 'string'] },
}), userController.changePassword);

// Default admin login (public)
router.post('/admin/login', validate({
    email: { in: 'body', rules: ['required', 'email'] },
    password: { in: 'body', rules: ['required', 'string'] },
}), async (req, res) => {
    const { email, password } = req.body;
    if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
        const token = jwt.sign({ id: 'admin_id', role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '7d' });
        return res.status(200).json({ success: true, message: 'Admin login successful', token });
    }
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
});

module.exports = router;