// config/db.js
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI_USE || process.env.MONGO_URI_LOCAL || process.env.MONGO_URI_ATLAS;
        await mongoose.connect(uri);
        console.log('MongoDB connected:', uri);
    } catch (err) {
        console.error('MongoDB connection error:', err.message);
    }
};

module.exports = connectDB;
