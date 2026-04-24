// controllers/seriesController.js
const { getSeriesList } = require('../services/cricketApi');
const Series = require('../models/Series');

exports.showSeries = async (req, res) => {
    try {
    const apiData = await getSeriesList();

    if (!apiData || apiData.status !== 'success') {
        return res.render('series', {
        title: 'Series Info',
        seriesList: [],
        error: 'Could not load series list from API.'
        });
    }

    const seriesList = (apiData.data || []).slice(0, 12);

    for (const s of seriesList) {
        await Series.findOneAndUpdate(
        { seriesId: s.id },
        {
            seriesId: s.id,
            name: s.name,
            startDate: s.startDate,
            endDate: s.endDate,
            odi: s.odi,
            t20: s.t20,
            test: s.test
        },
        { upsert: true, setDefaultsOnInsert: true }
        );
    }

    res.render('series', {
        title: 'Series Info',
        seriesList,
        error: null
    });
    } catch (err) {
    console.error('Series error:', err.message);
    res.render('series', {
        title: 'Series Info',
        seriesList: [],
        error: 'Unexpected error while loading series.'
    });
    }
};
