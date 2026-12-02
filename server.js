const express = require('express');
const path = require('path');
require('dotenv').config();

// Check whether JWT secret is loaded
console.log("JWT SECRET LOADED:", !!process.env.JWT_SECRET);

// Import routes
const noteRoutes = require('./routes/noteRoutes');
const authRoutes = require('./routes/authRoutes');

// Create Express application
const app = express();

// Server port
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// Request logger
app.use((req, res, next) => {
    console.log("REQUEST:", req.method, req.url);
    console.log("BODY:", req.body);
    next();
});

// Serve frontend files from public folder
app.use(express.static(path.join(__dirname, 'public')));

// Authentication routes
app.use('/api/auth', authRoutes);

// Notes API routes
app.use('/api/notes', noteRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`NoteAPI server running at http://localhost:${PORT}`);
});