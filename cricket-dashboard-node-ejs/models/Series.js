// models/Series.js
const mongoose = require('mongoose');

const seriesSchema = new mongoose.Schema({
    seriesId: { type: String, unique: true },
    name: String,
    startDate: String,
    endDate: String,
    odi: Number,
    t20: Number,
    test: Number
}, { timestamps: true });

module.exports = mongoose.model('Series', seriesSchema);
