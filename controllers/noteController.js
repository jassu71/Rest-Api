// Temporary in-memory storage for notes
let notes = [];

// Generate unique IDs for notes
let nextId = 1;


// GET: Retrieve all notes
const getAllNotes = (req, res) => {
    res.status(200).json({
        success: true,
        data: notes
    });
};


// GET: Retrieve a single note by ID
const getNoteById = (req, res) => {

    const id = Number(req.params.id);

    // Validate note ID
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid note ID"
        });
    }

    // Find note using ID
    const note = notes.find(note => note.id === id);

    // Check whether note exists
    if (!note) {
        return res.status(404).json({
            success: false,
            message: "Note not found"
        });
    }

    res.status(200).json({
        success: true,
        data: note
    });
};


// POST: Create a new note
const createNote = (req, res) => {

    // Get title and content from request body
    const { title, content } = req.body || {};

    // Validate input fields
    if (
        typeof title !== 'string' ||
        typeof content !== 'string' ||
        !title.trim() ||
        !content.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Valid title and content are required"
        });
    }

    // Create new note
    const newNote = {
        id: nextId++,
        title: title.trim(),
        content: content.trim()
    };

    // Store note in array
    notes.push(newNote);

    res.status(201).json({
        success: true,
        message: "Note created successfully",
        data: newNote
    });
};


// PUT: Update an existing note
const updateNote = (req, res) => {

    const id = Number(req.params.id);

    // Validate note ID
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid note ID"
        });
    }

    // Find note
    const note = notes.find(note => note.id === id);

    // Check whether note exists
    if (!note) {
        return res.status(404).json({
            success: false,
            message: "Note not found"
        });
    }

    // Get updated information
    const { title, content } = req.body || {};

    // Validate updated information
    if (
        typeof title !== 'string' ||
        typeof content !== 'string' ||
        !title.trim() ||
        !content.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Valid title and content are required"
        });
    }

    // Update note details
    note.title = title.trim();
    note.content = content.trim();

    res.status(200).json({
        success: true,
        message: "Note updated successfully",
        data: note
    });
};


// DELETE: Delete an existing note
const deleteNote = (req, res) => {

    const id = Number(req.params.id);

    // Validate note ID
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid note ID"
        });
    }

    // Find note index
    const noteIndex = notes.findIndex(note => note.id === id);

    // Check whether note exists
    if (noteIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Note not found"
        });
    }

    // Remove note from array
    notes.splice(noteIndex, 1);

    res.status(200).json({
        success: true,
        message: "Note deleted successfully"
    });
};


// Export all controller functions
module.exports = {
    getAllNotes,
    getNoteById,
    createNote,
    updateNote,
    deleteNote
};