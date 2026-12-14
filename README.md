# Notes App

A simple and interactive notes management application built with React. Users can create and manage their notes, track completed tasks, and organize their notes using different sorting options.

## Features

- Add new notes with a title and description.
- Delete existing notes.
- Mark notes as completed or incomplete.
- Sort notes by latest created.
- Sort notes by earliest created.
- Sort notes by completion status.
- Display the total number of notes.
- Track completed and open notes separately.
- Show the creation date of each note.
- Manage application state using React Context API and useReducer.

## Tech Stack

- **React** – Building the user interface.
- **Vite** – Development environment and build tool.
- **JavaScript (ES6+)** – Application logic.
- **CSS** – Styling and layout.
- **Context API** – Sharing notes state across components.
- **useReducer** – Managing notes actions and state updates.

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal (usually `http://localhost:5173`).

## Available Scripts

| Command           | Description                       |
| ----------------- | --------------------------------- |
| `npm run dev`     | Starts the development server     |
| `npm run build`   | Builds the project for production |
| `npm run preview` | Previews the production build     |

## Project Structure

```text
src/
├── components/
│   ├── AddNewNote.jsx
│   ├── NoteHeader.jsx
│   ├── NoteList.jsx
│   └── NoteStatus.jsx
├── context/
│   └── NotesContext.jsx
├── App.jsx
├── App.css
└── main.jsx
```

## Notes

- Notes are currently stored in React state and are not persisted after the application is refreshed.
- This project focuses on React state management, reusable components, and Context API.
