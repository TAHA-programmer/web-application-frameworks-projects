// controllers/scoreboardController.js
const { getMatchScorecard } = require('../services/cricketApi');

exports.showScoreboard = async (req, res) => {
    const matchId = req.params.id || req.query.id || process.env.T20_FINAL_MATCH_ID;

    if (!matchId) {
    return res.render('scoreboard', {
        title: 'Scoreboard',
        error: 'No match selected and no default match configured.',
        scorecard: null
    });
    }

    try {
    const apiData = await getMatchScorecard(matchId);

    if (!apiData || apiData.status !== 'success') {
        return res.render('scoreboard', {
        title: 'Scoreboard',
        error: 'Could not load scorecard from API.',
        scorecard: null
        });
    }

    const sc = apiData.data || {};
    res.render('scoreboard', {
        title: 'Scoreboard',
        error: null,
        scorecard: sc
    });
    } catch (err) {
    console.error('Scoreboard error:', err.message);
    res.render('scoreboard', {
        title: 'Scoreboard',
        error: 'Unexpected error while loading scorecard.',
        scorecard: null
    });
    }
};
