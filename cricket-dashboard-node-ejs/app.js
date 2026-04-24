// app.js
require('dotenv').config();
const express = require('express');
const path = require('path');
const connectDB = require('./config/db');

const app = express();

// connect Mongo (local or atlas depending on .env)
connectDB();

// view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// routes
const indexRoutes = require('./routes/index');
const playerRoutes = require('./routes/playerRoutes');

app.use('/', indexRoutes);
app.use('/players', playerRoutes);

// 404
app.use((req, res) => {
    res.status(404).render('error', {
    title: 'Not Found',
    message: 'Page not found.'
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
