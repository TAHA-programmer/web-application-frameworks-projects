// controllers/playerController.js
const { getPlayerInfo, searchPlayersByName } = require('../services/cricketApi');
const PlayerSearch = require('../models/PlayerSearch');

exports.showPlayerDetail = async (req, res) => {
    const playerId = req.params.id;

    if (!playerId) {
    return res.render('playerDetail', {
        title: 'Player Detail',
        player: null,
        error: 'No player selected.'
    });
    }

    try {
    const apiData = await getPlayerInfo(playerId);

    if (!apiData || apiData.status !== 'success') {
        return res.render('playerDetail', {
        title: 'Player Detail',
        player: null,
        error: 'Could not load player information.'
        });
    }

    res.render('playerDetail', {
        title: 'Player Detail',
        player: apiData.data,
        error: null
    });
    } catch (err) {
    console.error('Player detail error:', err.message);
    res.render('playerDetail', {
        title: 'Player Detail',
        player: null,
        error: 'Unexpected error while loading player information.'
    });
    }
};

exports.showSearchForm = (req, res) => {
    res.render('searchPlayer', {
    title: 'Search Player',
    players: [],
    query: '',
    error: null
    });
};

exports.handleSearch = async (req, res) => {
    const name = (req.body.name || '').trim();

  // validation
    if (!name) {
    return res.render('searchPlayer', {
        title: 'Search Player',
        players: [],
        query: '',
        error: 'Please enter a player name.'
    });
    }
    if (name.length < 3) {
    return res.render('searchPlayer', {
        title: 'Search Player',
        players: [],
        query: name,
        error: 'Name must be at least 3 characters.'
    });
    }

    try {
    const apiData = await searchPlayersByName(name);

    if (!apiData || apiData.status !== 'success') {
        return res.render('searchPlayer', {
        title: 'Search Player',
        players: [],
        query: name,
        error: 'Could not search players from API.'
        });
    }

    const players = apiData.data || [];

    await PlayerSearch.create({
        query: name,
        resultsCount: players.length
    });

    res.render('searchPlayer', {
        title: 'Search Player',
        players,
        query: name,
        error: null
    });
    } catch (err) {
    console.error('Search player error:', err.message);
    res.render('searchPlayer', {
        title: 'Search Player',
        players: [],
        query: name,
        error: 'Unexpected error while searching players.'
    });
    }
};
