const express = require('express');

// Import note routes
const noteRoutes = require('./routes/noteRoutes');

// Create Express application
const app = express();

// Define server port
const PORT = 5000;

// Middleware to parse JSON requests
app.use(express.json());

// Welcome route
app.get('/', (req, res) => {
    res.send('Welcome to NoteAPI! Server is running successfully.');
});

// Connect note routes
app.use('/api/notes', noteRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`NoteAPI server running at http://localhost:${PORT}`);
});