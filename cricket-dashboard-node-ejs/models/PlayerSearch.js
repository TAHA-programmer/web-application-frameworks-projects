// models/PlayerSearch.js
const mongoose = require('mongoose');

const playerSearchSchema = new mongoose.Schema({
    query: String,
    resultsCount: Number
}, { timestamps: true });

module.exports = mongoose.model('PlayerSearch', playerSearchSchema);
