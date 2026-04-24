// controllers/teamsController.js
const { getMatchSquad } = require('../services/cricketApi');

exports.showFinalTeams = async (req, res) => {
    const matchId = process.env.T20_FINAL_MATCH_ID;

    if (!matchId) {
    return res.render('teams', {
        title: 'T20 Final Teams',
        squads: [],
        error: 'T20_FINAL_MATCH_ID is not configured in .env.'
    });
    }

    try {
    const apiData = await getMatchSquad(matchId);

    if (!apiData || apiData.status !== 'success') {
        return res.render('teams', {
        title: 'T20 Final Teams',
        squads: [],
        error: 'Could not load squads from API.'
        });
    }

    const squads = apiData.data || [];

    res.render('teams', {
        title: 'T20 Final Teams',
        squads,
        error: null
    });
    } catch (err) {
    console.error('Teams error:', err.message);
    res.render('teams', {
        title: 'T20 Final Teams',
        squads: [],
        error: 'Unexpected error while loading squads.'
    });
    }
};
