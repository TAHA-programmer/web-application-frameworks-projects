// routes/index.js
const express = require('express');
const router = express.Router();

const homeController = require('../controllers/homeController');
const scoreboardController = require('../controllers/scoreboardController');
const seriesController = require('../controllers/seriesController');
const teamsController = require('../controllers/teamsController');

// Home
router.get('/', homeController.showHome);

// Scoreboard – default final + by match id
router.get('/scoreboard', scoreboardController.showScoreboard);
router.get('/scoreboard/:id', scoreboardController.showScoreboard);

// Series info
router.get('/series', seriesController.showSeries);

// T20 final teams
router.get('/teams', teamsController.showFinalTeams);

module.exports = router;
