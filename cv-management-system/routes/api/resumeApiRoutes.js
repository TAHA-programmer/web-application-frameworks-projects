// routes/api/resumeApiRoutes.js
const express = require('express');
const router = express.Router();
const upload = require('../../middlewares/upload');
const c = require('../../controllers/resumeController');

// JSON API
router.get('/resumes', c.apiAll);
router.get('/resumes/:id', c.apiOne);
router.post(
    '/resumes',
    upload.fields([{ name: 'image', maxCount: 1 }, { name: 'documents', maxCount: 20 }]),
    c.apiCreate
);
router.patch(
    '/resumes/:id',
    upload.fields([{ name: 'image', maxCount: 1 }, { name: 'documents', maxCount: 20 }]),
    c.apiPatch
);
router.delete('/resumes/:id', c.apiDelete);

module.exports = router;
