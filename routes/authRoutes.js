const express = require("express");

const router = express.Router();

// Import authentication functions
const {
    signup,
    login
} = require("../controllers/authController");

// Signup route
router.post("/signup", signup);

// Login route
router.post("/login", login);

module.exports = router;