// ======================================
// NOTEAPI - COMPLETE FRONTEND JAVASCRIPT
// ======================================


// HTML Elements
const loginSection = document.getElementById("loginSection");
const signupSection = document.getElementById("signupSection");
const dashboardSection = document.getElementById("dashboardSection");


// ======================================
// SWITCH BETWEEN LOGIN AND SIGNUP
// ======================================

document.getElementById("showSignup").addEventListener("click", function (e) {
    e.preventDefault();

    loginSection.classList.add("hidden");
    signupSection.classList.remove("hidden");
});

document.getElementById("showLogin").addEventListener("click", function (e) {
    e.preventDefault();

    signupSection.classList.add("hidden");
    loginSection.classList.remove("hidden");
});


// ======================================
// SIGNUP
// ======================================

document.getElementById("signupForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;

    const message = document.getElementById("signupMessage");

    message.textContent = "Creating account...";

    try {
        const response = await fetch("/api/auth/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                password
            })
        });

        const data = await response.json();

        message.textContent = data.message || "Signup completed.";

        if (response.ok) {
            document.getElementById("signupForm").reset();

            setTimeout(() => {
                signupSection.classList.add("hidden");
                loginSection.classList.remove("hidden");

                document.getElementById("loginEmail").value = email;
                message.textContent = "";
            }, 1200);
        }

    } catch (error) {
        console.error("Signup error:", error);
        message.textContent = "Unable to connect to server.";
    }
});


// ======================================
// LOGIN
// ======================================

document.getElementById("loginForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const message = document.getElementById("loginMessage");

    message.textContent = "Logging in...";

    try {
        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        if (response.ok) {

            // Save JWT token
            localStorage.setItem("token", data.token);

            // Display dashboard
            loginSection.classList.add("hidden");
            signupSection.classList.add("hidden");
            dashboardSection.classList.remove("hidden");

            document.getElementById("welcomeName").textContent =
                "Welcome, " + data.user.name;

            message.textContent = "";

            // Load user's notes
            loadNotes();

        } else {
            message.textContent = data.message || "Login failed.";
        }

    } catch (error) {
        console.error("Login error:", error);
        message.textContent = "Unable to connect to server.";
    }
});


// ======================================
// LOAD NOTES
// ======================================

async function loadNotes() {

    const token = localStorage.getItem("token");
    const notesList = document.getElementById("notesList");

    if (!token) return;

    try {
        const response = await fetch("/api/notes", {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        const result = await response.json();

        if (!response.ok) {
            notesList.textContent = result.message || "Unable to load notes.";
            return;
        }

        notesList.innerHTML = "";

        if (!result.data || result.data.length === 0) {
            notesList.textContent = "No notes yet. Create your first note!";
            return;
        }

        result.data.forEach(note => {

            const card = document.createElement("div");
            card.className = "note-card";

            const title = document.createElement("h3");
            title.textContent = note.title;

            const content = document.createElement("p");
            content.textContent = note.content;

            card.appendChild(title);
            card.appendChild(content);

            notesList.appendChild(card);
        });

    } catch (error) {
        console.error("Load notes error:", error);
        notesList.textContent = "Unable to load notes.";
    }
}


// ======================================
// ADD NOTE
// ======================================

document.getElementById("saveNoteButton").addEventListener("click", async function (e) {

    e.preventDefault();

    const title = document.getElementById("noteTitle").value.trim();
    const content = document.getElementById("noteContent").value.trim();

    const message = document.getElementById("noteMessage");
    const token = localStorage.getItem("token");

    if (!token) {
        message.textContent = "Please login first.";
        return;
    }

    if (!title || !content) {
        message.textContent = "Please enter both title and content.";
        return;
    }

    message.textContent = "Saving note...";

    try {
        const response = await fetch("/api/notes", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({
                title,
                content
            })
        });

        const result = await response.json();

        if (response.ok) {

            message.textContent = "Note added successfully!";

            document.getElementById("noteTitle").value = "";
            document.getElementById("noteContent").value = "";

            await loadNotes();

        } else {
            message.textContent = result.message || "Unable to save note.";
        }

    } catch (error) {
        console.error("Add note error:", error);
        message.textContent = "Unable to connect to server.";
    }
});


// ======================================
// LOGOUT
// ======================================

document.getElementById("logoutButton").addEventListener("click", function () {

    localStorage.removeItem("token");

    dashboardSection.classList.add("hidden");
    signupSection.classList.add("hidden");
    loginSection.classList.remove("hidden");

    document.getElementById("loginForm").reset();
});


// ======================================
// RESTORE SESSION
// ======================================

// If a token exists, show the dashboard.
// The backend will verify the token when notes are loaded.

async function restoreSession() {

    const token = localStorage.getItem("token");

    if (!token) return;

    loginSection.classList.add("hidden");
    signupSection.classList.add("hidden");
    dashboardSection.classList.remove("hidden");

    document.getElementById("welcomeName").textContent = "Welcome back!";

    await loadNotes();
}

restoreSession();