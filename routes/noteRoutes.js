const express = require('express');
const router = express.Router();

// Import authentication middleware
const authMiddleware = require('../middleware/authMiddleware');

// Import controller functions
const {
    getAllNotes,
    getNoteById,
    createNote,
    updateNote,
    deleteNote
} = require('../controllers/noteController');

// Protect all Notes API routes
router.use(authMiddleware);

// GET: Get all notes
router.get('/', getAllNotes);

// GET: Get note by ID
router.get('/:id', getNoteById);

// POST: Create a new note
router.post('/', createNote);

// PUT: Update a note
router.put('/:id', updateNote);

// DELETE: Delete a note
router.delete('/:id', deleteNote);

// Export router
module.exports = router;