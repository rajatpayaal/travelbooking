require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

const run = async () => {
    try {
        const uri = process.env.DATABASE_URL || process.env.MONGO_URI;
        if (!uri) throw new Error('DATABASE_URL or MONGO_URI not set');
        await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });

        const email = process.env.ADMIN_EMAIL || 'admin@travelbooking.com';
        const password = process.env.ADMIN_PASSWORD || 'Admin@1234';
        const name = process.env.ADMIN_NAME || 'Admin';
        const phone = process.env.ADMIN_PHONE || '0000000000';

        let user = await User.findOne({ email });
        if (!user) {
            user = new User({ name, email, password, phone, role: 'admin' });
            await user.save();
            console.log('Admin user created:', email);
        } else {
            console.log('Admin user already exists:', email);
        }
        await mongoose.disconnect();
        process.exit(0);
    } catch (err) {
        console.error('Seed failed:', err.message);
        process.exit(1);
    }
};

run();