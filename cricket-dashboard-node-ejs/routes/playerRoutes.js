// routes/playerRoutes.js
const express = require('express');
const router = express.Router();
const playerController = require('../controllers/playerController');

// /players/search (GET form, POST search)
router.get('/search', playerController.showSearchForm);
router.post('/search', playerController.handleSearch);

// /players/:id detail
router.get('/:id', playerController.showPlayerDetail);

module.exports = router;
