// controllers/homeController.js
const { getRecentMatches } = require('../services/cricketApi');
const Match = require('../models/Match');

exports.showHome = async (req, res) => {
    try {
    const apiData = await getRecentMatches();

    if (!apiData || apiData.status !== 'success') {
        return res.render('home', {
        title: 'Cricket Dashboard',
        matches: [],
        error: 'Could not load recent matches from API.'
        });
    }

    const matches = (apiData.data || []).slice(0, 12);

    // Save/update some matches to Mongo for assignment
    for (const m of matches) {
        await Match.findOneAndUpdate(
        { matchId: m.id },
        {
            matchId: m.id,
            name: m.name,
            matchType: m.matchType,
            status: m.status,
            venue: m.venue,
            dateTimeGMT: m.dateTimeGMT
        },
        { upsert: true, setDefaultsOnInsert: true }
        );
    }

    res.render('home', {
        title: 'Cricket Dashboard',
        matches,
        error: null
    });
    } catch (err) {
    console.error('Home error:', err.message);
    res.render('home', {
        title: 'Cricket Dashboard',
        matches: [],
        error: 'Unexpected error while loading matches.'
    });
    }
};
