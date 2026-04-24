// server.js
require('dotenv').config();
const path = require('path');
const express = require('express');
const methodOverride = require('method-override');
const connectDB = require('./config/db');

// Routers
const resumeViewRoutes = require('./routes/view/resumeViewRoutes');
const resumeApiRoutes = require('./routes/api/resumeApiRoutes');

const app = express();

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Body parsers
app.use(express.urlencoded({ extended: true })); // forms
app.use(express.json());                         // JSON

// Method override for PATCH/DELETE via forms
// Use ?_method=PATCH or hidden input named _method
app.use(methodOverride('_method'));

// Static folders: uploads & public
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));
app.use(express.static(path.join(__dirname, 'public'))); // if you add custom CSS/JS later

// Decide DB URI (local vs remote). Handle REMORT typo gracefully.
const useRemote = String(process.env.USE_REMOTE).toLowerCase() === 'true';
const remoteURI = process.env.MONGO_URI_REMOTE || process.env.MONGO_URI_REMORT;
const localURI = process.env.MONGO_URI_LOCAL;
const mongoURI = useRemote ? remoteURI : localURI;

if (!mongoURI) {
    console.error('No MongoDB URI found. Check your .env: MONGO_URI_LOCAL and MONGO_URI_REMOTE/MONGO_URI_REMORT');
    process.exit(1);
}

// Connect DB
connectDB(mongoURI);

// Routes
app.use('/', resumeViewRoutes);          // pages + home
app.use('/api', resumeApiRoutes);        // REST API under /api

// 404 handler (basic)
app.use((req, res) => {
    res.status(404);
  // Render a simple 404 page or JSON depending on Accept
    if (req.accepts('html')) return res.render('404', { url: req.originalUrl });
    if (req.accepts('json')) return res.json({ error: 'Not found' });
    return res.type('txt').send('Not found');
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
