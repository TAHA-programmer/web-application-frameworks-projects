// controllers/resumeController.js
const Resume = require('../models/Resume');

function splitCSV(v) {
    if (!v) return [];
    return v.split(',').map(s => s.trim()).filter(Boolean);
}

// PAGES (EJS)
exports.home = (_req, res) => res.render('home');

exports.list = async (_req, res) => {
    const resumes = await Resume.find().sort({ createdAt: -1 });
    res.render('resumes/index', { resumes });
};

exports.newForm = (_req, res) => res.render('resumes/newCV');

exports.create = async (req, res) => {
    const image = req.files?.image?.[0] ? '/uploads/' + req.files.image[0].filename : '';
    const documents = (req.files?.documents || []).map(f => '/uploads/' + f.filename);
    const b = req.body;

    await Resume.create({
        fullName: b.fullName,
        image, documents,
        phone: b.phone, email: b.email,
        summary: b.summary, researchStatement: b.researchStatement,
        qualifications: splitCSV(b.qualifications),
        certifications: splitCSV(b.certifications),
        experience: splitCSV(b.experience),
        skills: splitCSV(b.skills),
        languages: splitCSV(b.languages),
        hobbies: splitCSV(b.hobbies),
});

    res.redirect('/resumes');
};

exports.details = async (req, res) => {
    const r = await Resume.findById(req.params.id);
    if (!r) return res.redirect('/resumes');
    res.render('resumes/details', { r });
};

exports.editForm = async (req, res) => {
    const r = await Resume.findById(req.params.id);
    if (!r) return res.redirect('/resumes');
    res.render('resumes/edit', { r });
};

exports.updateFromForm = async (req, res) => {
    const b = req.body;
    const update = {
        fullName: b.fullName,
        phone: b.phone,
        email: b.email,
        summary: b.summary,
        researchStatement: b.researchStatement,
        qualifications: splitCSV(b.qualifications),
        certifications: splitCSV(b.certifications),
        experience: splitCSV(b.experience),
        skills: splitCSV(b.skills),
        languages: splitCSV(b.languages),
        hobbies: splitCSV(b.hobbies),
};

    if (req.files?.image?.[0]) update.image = '/uploads/' + req.files.image[0].filename;
    if (req.files?.documents?.length) {
    update.documents = (req.files.documents || []).map(f => '/uploads/' + f.filename);
}

    await Resume.findByIdAndUpdate(req.params.id, update);
    res.redirect('/resumes');
};

exports.deleteFromForm = async (req, res) => {
    await Resume.findByIdAndDelete(req.params.id);
    res.redirect('/resumes');
};

// API
exports.apiAll = async (_req, res) => res.json(await Resume.find().sort({ createdAt: -1 }));
exports.apiOne = async (req, res) => {
    const r = await Resume.findById(req.params.id);
    if (!r) return res.status(404).json({ message: 'Not found' });
    res.json(r);
};
exports.apiCreate = async (req, res) => {
    const image = req.files?.image?.[0] ? '/uploads/' + req.files.image[0].filename : '';
    const documents = (req.files?.documents || []).map(f => '/uploads/' + f.filename);
    const b = req.body;

    const r = await Resume.create({
        fullName: b.fullName,
        image, documents,
        phone: b.phone, email: b.email,
        summary: b.summary, researchStatement: b.researchStatement,
        qualifications: splitCSV(b.qualifications),
        certifications: splitCSV(b.certifications),
        experience: splitCSV(b.experience),
        skills: splitCSV(b.skills),
        languages: splitCSV(b.languages),
        hobbies: splitCSV(b.hobbies),
});
    res.status(201).json(r);
};
exports.apiPatch = async (req, res) => {
    const u = { ...req.body };
    ['qualifications','certifications','experience','skills','languages','hobbies'].forEach(k => {
    if (u[k] && typeof u[k] === 'string') u[k] = splitCSV(u[k]);
});
    if (req.files?.image?.[0]) u.image = '/uploads/' + req.files.image[0].filename;
    if (req.files?.documents?.length) u.documents = (req.files.documents || []).map(f => '/uploads/' + f.filename);
    const r = await Resume.findByIdAndUpdate(req.params.id, u, { new: true });
    if (!r) return res.status(404).json({ message: 'Not found' });
    res.json(r);
};
exports.apiDelete = async (req, res) => {
    const r = await Resume.findByIdAndDelete(req.params.id);
    if (!r) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
};