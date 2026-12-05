
// ======================================
// NOTEAPI - COMPLETE CRUD FRONTEND
// ======================================

const loginSection = document.getElementById("loginSection");
const signupSection = document.getElementById("signupSection");
const dashboardSection = document.getElementById("dashboardSection");

let editingNoteId = null;

// ======================================
// SWITCH LOGIN / SIGNUP
// ======================================

document.getElementById("showSignup").addEventListener("click", e => {
    e.preventDefault();
    loginSection.classList.add("hidden");
    signupSection.classList.remove("hidden");
});

document.getElementById("showLogin").addEventListener("click", e => {
    e.preventDefault();
    signupSection.classList.add("hidden");
    loginSection.classList.remove("hidden");
});

// ======================================
// SIGNUP
// ======================================

document.getElementById("signupForm").addEventListener("submit", async e => {
    e.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    const message = document.getElementById("signupMessage");

    message.textContent = "Creating account...";

    try {
        const response = await fetch("/api/auth/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password })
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
            }, 1000);
        }
    } catch (error) {
        message.textContent = "Unable to connect to server.";
    }
});

// ======================================
// LOGIN
// ======================================

document.getElementById("loginForm").addEventListener("submit", async e => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("loginMessage");

    message.textContent = "Logging in...";

    try {
        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            message.textContent = data.message || "Login failed.";
            return;
        }

        localStorage.setItem("token", data.token);

        loginSection.classList.add("hidden");
        signupSection.classList.add("hidden");
        dashboardSection.classList.remove("hidden");

        document.getElementById("welcomeName").textContent =
            "Welcome, " + data.user.name;

        message.textContent = "";
        await loadNotes();

    } catch (error) {
        message.textContent = "Unable to connect to server.";
    }
});

// ======================================
// LOAD NOTES - READ
// ======================================

async function loadNotes() {
    const token = localStorage.getItem("token");
    const notesList = document.getElementById("notesList");

    if (!token) return;

    notesList.textContent = "Loading notes...";

    try {
        const response = await fetch("/api/notes", {
            headers: { Authorization: "Bearer " + token }
        });

        const result = await response.json();

        if (response.status === 401 || response.status === 403) {
            logout();
            return;
        }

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

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.type = "button";
            editButton.addEventListener("click", () => startEdit(note));

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.type = "button";
            deleteButton.addEventListener("click", () => deleteNote(note.id));

            card.append(title, content, editButton, deleteButton);
            notesList.appendChild(card);
        });

    } catch (error) {
        console.error(error);
        notesList.textContent = "Unable to connect to server.";
    }
}

// ======================================
// CREATE / UPDATE NOTE
// ======================================

document.getElementById("saveNoteButton").addEventListener("click", async e => {
    e.preventDefault();

    const titleInput = document.getElementById("noteTitle");
    const contentInput = document.getElementById("noteContent");
    const message = document.getElementById("noteMessage");

    const title = titleInput.value.trim();
    const content = contentInput.value.trim();
    const token = localStorage.getItem("token");

    if (!token) {
        message.textContent = "Please login first.";
        return;
    }

    if (!title || !content) {
        message.textContent = "Please enter both title and content.";
        return;
    }

    const isEditing = editingNoteId !== null;
    const url = isEditing
        ? `/api/notes/${editingNoteId}`
        : "/api/notes";

    message.textContent = isEditing ? "Updating note..." : "Saving note...";

    try {
        const response = await fetch(url, {
            method: isEditing ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + token
            },
            body: JSON.stringify({ title, content })
        });

        const result = await response.json();

        if (!response.ok) {
            message.textContent = result.message || "Operation failed.";
            return;
        }

        message.textContent = isEditing
            ? "Note updated successfully!"
            : "Note created successfully!";

        resetNoteForm();
        await loadNotes();

    } catch (error) {
        console.error(error);
        message.textContent = "Unable to connect to server.";
    }
});

// ======================================
// START EDIT
// ======================================

function startEdit(note) {
    editingNoteId = note.id;

    document.getElementById("noteTitle").value = note.title;
    document.getElementById("noteContent").value = note.content;

    document.getElementById("saveNoteButton").textContent = "Update Note";
    document.getElementById("noteMessage").textContent =
        "Editing note. Modify the fields and click Update Note.";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// ======================================
// DELETE NOTE
// ======================================

async function deleteNote(id) {
    if (!confirm("Are you sure you want to delete this note?")) return;

    const token = localStorage.getItem("token");

    try {
        const response = await fetch(`/api/notes/${id}`, {
            method: "DELETE",
            headers: { Authorization: "Bearer " + token }
        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.message || "Unable to delete note.");
            return;
        }

        if (editingNoteId === id) resetNoteForm();

        document.getElementById("noteMessage").textContent =
            "Note deleted successfully.";

        await loadNotes();

    } catch (error) {
        console.error(error);
        alert("Unable to connect to server.");
    }
}

// ======================================
// RESET NOTE FORM
// ======================================

function resetNoteForm() {
    editingNoteId = null;

    document.getElementById("noteTitle").value = "";
    document.getElementById("noteContent").value = "";
    document.getElementById("saveNoteButton").textContent = "Save Note";
}

// ======================================
// LOGOUT
// ======================================

function logout() {
    localStorage.removeItem("token");

    dashboardSection.classList.add("hidden");
    signupSection.classList.add("hidden");
    loginSection.classList.remove("hidden");

    document.getElementById("loginForm").reset();
    document.getElementById("notesList").innerHTML = "";
    resetNoteForm();
}

document.getElementById("logoutButton").addEventListener("click", logout);

// ======================================
// RESTORE SESSION
// ======================================

async function restoreSession() {
    if (!localStorage.getItem("token")) return;

    loginSection.classList.add("hidden");
    signupSection.classList.add("hidden");
    dashboardSection.classList.remove("hidden");

    document.getElementById("welcomeName").textContent = "Welcome back!";

    await loadNotes();
}

restoreSession();
