const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { ApiError } = require('../utils/helpers');

const registerUser = async ({ name, email, password, phone, role ='user'}) => {
    const exists = await User.findOne({ email });
    if (exists) throw new ApiError(409, 'Email already registered');
    const user = new User({ name, email, password, phone, role });
    await user.save();
    return user;
};

const loginUser = async ({ email, password }) => {
    const user = await User.findOne({ email });
    if (!user) throw new ApiError(401, 'Invalid credentials');
    const ok = await user.comparePassword(password);
    if (!ok) throw new ApiError(401, 'Invalid credentials');
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    return { token };
};

const Booking = require('../models/Booking');

const getUserProfile = async (userId) => {
    const user = await User.findById(userId).select('-password');
    if (!user) throw new ApiError(404, 'User not found');
    // Aggregate stats
    const bookings = await Booking.find({ user: userId });
    const totalBookings = bookings.length;
    const totalSpent = bookings
        .filter(b => b.paymentStatus === 'paid')
        .reduce((sum, b) => sum + (b.totalAmount || 0), 0);
    return { ...user.toObject(), stats: { totalBookings, totalSpent, loyaltyPoints: user.loyaltyPoints || 0 } };
};

const updateUserProfile = async (userId, updateData) => {
    const user = await User.findById(userId);
    if (!user) throw new ApiError(404, 'User not found');
    
    // Check if email is being updated and if it's already taken
    if (updateData.email && updateData.email !== user.email) {
        const existingUser = await User.findOne({ email: updateData.email });
        if (existingUser) throw new ApiError(409, 'Email already registered');
    }
    
    // Update only provided fields
    Object.keys(updateData).forEach(key => {
        if (updateData[key] !== undefined) {
            user[key] = updateData[key];
        }
    });
    
    await user.save();
    return user.select('-password');
};

const seedAdminUser = async () => {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@1234';
    const adminName = process.env.ADMIN_NAME || 'Admin';
    const adminPhone = process.env.ADMIN_PHONE || '0000000000';

    const exists = await User.findOne({ email: adminEmail });
    if (!exists) {
        const adminUser = new User({ name: adminName, email: adminEmail, password: adminPassword, phone: adminPhone, role: 'admin' });
        await adminUser.save();
        console.log('Default admin user created:', adminEmail);
    } else {
        console.log('Default admin user already exists:', adminEmail);
    }
};

module.exports = { registerUser, loginUser, getUserProfile, updateUserProfile, seedAdminUser };
// Change password service
const changePassword = async (userId, oldPassword, newPassword) => {
    const user = await User.findById(userId);
    if (!user) throw new ApiError(404, 'User not found');
    const match = await user.comparePassword(oldPassword);
    if (!match) throw new ApiError(401, 'Old password incorrect');
    user.password = newPassword; // will be hashed by pre-save
    await user.save();
    return true;
};

module.exports.changePassword = changePassword;