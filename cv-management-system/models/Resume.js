// models/Resume.js
const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    image: String,                 // "/uploads/filename"
    documents: [String],           // ["/uploads/doc1.pdf", "/uploads/doc2.docx"]
    phone: String,
    email: String,
    summary: String,
    researchStatement: String,
    qualifications: [String],
    certifications: [String],
    experience: [String],
    skills: [String],
    languages: [String],
    hobbies: [String],
}, { collection: 'resumes', timestamps: true });

module.exports = mongoose.model('Resume', resumeSchema);
