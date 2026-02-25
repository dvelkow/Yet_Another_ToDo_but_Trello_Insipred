# Yet Another ToDo but Trello Inspired

A minimal Trello-style desktop task manager built with Electron and SQLite.

## Features

- **Kanban board** with drag-and-drop between "Active" and "Started" columns
- **Completed tasks view** with day-by-day filtering (last 8 days)
- **Idea tagging** to distinguish ideas from regular tasks
- **Image attachments** via clipboard paste (stored as base64)
- **Persistent storage** using SQLite (better-sqlite3)
- Bulgarian-language UI

## Tech Stack

- Electron
- better-sqlite3
- Single-file HTML/CSS/JS frontend (no framework)

## Getting Started

```bash
npm install
npm start
```

## Build

```bash
npm run build
```

Produces a portable `.exe` for Windows.
