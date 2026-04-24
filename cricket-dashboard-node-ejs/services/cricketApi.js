// services/cricketApi.js
const axios = require('axios');

const BASE_URL = 'https://api.cricapi.com/v1';

const getApiKey = () => {
    if (!process.env.CRICAPI_KEY) {
        console.warn('CRICAPI_KEY is not set in .env');
    }
    return process.env.CRICAPI_KEY;
};

// 1) Recent matches (for homepage & scoreboard list)
async function getRecentMatches() {
    const apikey = getApiKey();
    const res = await axios.get(`${BASE_URL}/matches`, {
    params: { apikey, offset: 0 }
    });
    return res.data;
}

// 2) Series list (for Series Info page)
async function getSeriesList() {
    const apikey = getApiKey();
    const res = await axios.get(`${BASE_URL}/series`, {
    params: { apikey, offset: 0 }
    });
    return res.data;
}

// 3) Scorecard for a match (Score Board page)
async function getMatchScorecard(matchId) {
    const apikey = getApiKey();
    const res = await axios.get(`${BASE_URL}/match_scorecard`, {
        params: { apikey, offset: 0, id: matchId }
    });
    return res.data;
}

// 4) Squads / teams for a match (T20 World Cup final)
async function getMatchSquad(matchId) {
    const apikey = getApiKey();
    const res = await axios.get(`${BASE_URL}/match_squad`, {
        params: { apikey, offset: 0, id: matchId }
    });
    return res.data;
}

// 5) Player info by ID (for player detail page)
async function getPlayerInfo(playerId) {
    const apikey = getApiKey();
    const res = await axios.get(`${BASE_URL}/players_info`, {
        params: { apikey, offset: 0, id: playerId }
    });
    return res.data;
}

// 6) Search players by name (Search Player page)
async function searchPlayersByName(name) {
    const apikey = getApiKey();
    const res = await axios.get(`${BASE_URL}/players`, {
        params: { apikey, offset: 0, search: name }
    });
    return res.data;
}

module.exports = {
    getRecentMatches,
    getSeriesList,
    getMatchScorecard,
    getMatchSquad,
    getPlayerInfo,
    searchPlayersByName
};
