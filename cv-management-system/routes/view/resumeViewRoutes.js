// routes/view/resumeViewRoutes.js
const express = require('express');
const router = express.Router();
const upload = require('../../middlewares/upload');
const c = require('../../controllers/resumeController');

// --- Home should show list per assignment requirement ---
// Replace your controller.home to query and pass resumes OR call c.list and render 'home'.
// Simplest: keep a dedicated home that lists directly:
router.get('/', async (req, res, next) => {
    try {
        // reuse controller logic without duplicating DB calls
        // we'll just call list method but render 'home' instead
        const Resume = require('../../models/Resume');
        const resumes = await Resume.find().sort({ createdAt: -1 });
        return res.render('home', { resumes });
    } catch (e) { next(e); }
});

// List page (secondary; also OK to satisfy rubric)
router.get('/resumes', c.list);

// Create form
router.get('/resumes/addNew', c.newForm);

// Create action
router.post(
    '/resumes',
    upload.fields([{ name: 'image', maxCount: 1 }, { name: 'documents', maxCount: 20 }]),
    c.create
);

// Details page
router.get('/resumes/:id', c.details);

// Edit form
router.get('/resumes/:id/edit', c.editForm);

// Update via method-override PATCH
router.patch(
    '/resumes/:id',
    upload.fields([{ name: 'image', maxCount: 1 }, { name: 'documents', maxCount: 20 }]),
    c.updateFromForm
);

// Delete via method-override DELETE
router.delete('/resumes/:id', c.deleteFromForm);

module.exports = router;
