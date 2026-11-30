# NoteAPI – Simple REST API using Node.js and Express

## Project Overview

NoteAPI is a beginner-friendly REST API application developed using Node.js and Express.js.

The application allows users to create, view, update, and delete notes through RESTful API endpoints.

This project was developed as part of the CodeOrbit Tech Full Stack Development Internship.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman
- JSON

## Features

- Create new notes.
- Retrieve all notes.
- Retrieve individual notes using their ID.
- Update existing notes.
- Delete notes.
- Input validation.
- Error handling.
- JSON-based API responses.

## Project Structure

```text
NoteAPI/
│
├── controllers/
│   └── noteController.js
│
├── routes/
│   └── noteRoutes.js
│
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd NoteAPI
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

The server runs at:

http://localhost:5000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/notes | Retrieve all notes |
| GET | /api/notes/:id | Retrieve a specific note |
| POST | /api/notes | Create a new note |
| PUT | /api/notes/:id | Update an existing note |
| DELETE | /api/notes/:id | Delete a note |

## Sample POST Request

Endpoint:

POST /api/notes

Request Body:

```json
{
    "title": "My First Note",
    "content": "Learning Node.js and Express"
}
```

## Sample API Response

```json
{
    "success": true,
    "message": "Note created successfully",
    "data": {
        "id": 1,
        "title": "My First Note",
        "content": "Learning Node.js and Express"
    }
}
```

## Testing

All API endpoints can be tested using Postman.

The following operations were implemented:

- POST – Create Note
- GET – Retrieve Notes
- PUT – Update Note
- DELETE – Delete Note

Error handling and input validation are also implemented.

## Data Storage

This project uses an in-memory JavaScript array to store notes.

Note: All stored notes are cleared when the server restarts.

## Learning Outcomes

- Understanding REST API architecture.
- Working with Node.js and Express.js.
- Implementing CRUD operations.
- Understanding HTTP methods and status codes.
- Testing APIs using Postman.
- Handling invalid requests and errors.

## Internship

Developed as part of the CodeOrbit Tech – Full Stack Development Internship.

## Author

Jaswanth Kumar
