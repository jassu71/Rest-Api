const fs = require("fs").promises;
const path = require("path");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Location of users.json
const usersFile = path.join(__dirname, "../data/users.json");

// Read users from JSON file
const getUsers = async () => {
    try {
        const data = await fs.readFile(usersFile, "utf8");
        return JSON.parse(data);
    } catch (error) {
        if (error.code === "ENOENT") {
            return [];
        }
        throw error;
    }
};

// Save users to JSON file
const saveUsers = async (users) => {
    await fs.writeFile(usersFile, JSON.stringify(users, null, 2));
};

// SIGNUP FUNCTION
const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must contain at least 6 characters"
            });
        }

        const users = await getUsers();

        const existingUser = users.find(
            user => user.email.toLowerCase() === email.trim().toLowerCase()
        );

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {
            id: Date.now().toString(),
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password: hashedPassword
        };

        users.push(newUser);

        await saveUsers(users);

        return res.status(201).json({
            message: "User registered successfully",
            user: {
                id: newUser.id,
                name: newUser.name,
                email: newUser.email
            }
        });

    } catch (error) {
        console.error("Signup Error:", error);

        return res.status(500).json({
            message: "Signup failed",
            error: error.message
        });
    }
};

// LOGIN FUNCTION
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const users = await getUsers();

        const user = users.find(
            user => user.email === email.trim().toLowerCase()
        );

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Check JWT secret
        const jwtSecret = process.env.JWT_SECRET;

        console.log("JWT SECRET IN LOGIN:", !!jwtSecret);

        if (!jwtSecret) {
            throw new Error("JWT_SECRET is missing in the environment");
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            jwtSecret,
            {
                expiresIn: "1h"
            }
        );

        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            message: "Login failed",
            error: error.message
        });
    }
};

module.exports = {
    signup,
    login
};