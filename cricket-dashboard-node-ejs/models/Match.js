// models/Match.js
const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema({
    matchId: String,
    name: String,
    matchType: String,
    status: String,
    venue: String,
    dateTimeGMT: String,
}, { timestamps: true });

module.exports = mongoose.model('Match', matchSchema);
