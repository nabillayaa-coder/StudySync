# 📚 StudySync

StudySync is a modern full-stack study management web application built to help students organize tasks, track progress, and manage study goals efficiently.

The project was developed using a React frontend and a Node.js + Express backend with SQLite database integration.

---

#  Features

-  Create study tasks
-  Delete tasks
-  Mark tasks as completed
-  Filter tasks (All / Open / Completed)
-  Dark mode support
-  Task priorities
-  Subject categorization
-  Persistent data storage with SQLite
-  Responsive modern UI
-  Full-stack architecture

---

#  Tech Stack

## Frontend
- React
- TypeScript
- CSS
- Vite

## Backend
- Node.js
- Express.js
- TypeScript

## Database
- SQLite3

## Version Control
- Git
- GitHub

---

#  Project Structure

```bash
StudySync/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── server.ts
│   │   └── database.ts
│   └── package.json
│
└── README.md

---

#  API Endpoints

Base URL:

```http
http://localhost:3001
```

## Health Check

```http
GET /
```

Checks if the backend server is running.

---

## Get All Tasks

```http
GET /tasks
```

Returns all tasks stored in the SQLite database.

---

## Create Task

```http
POST /tasks
```

Example request body:

```json
{
  "title": "Study React",
  "subject": "Web Development",
  "priority": "High",
  "dueDate": "2026-05-15"
}
```

Example response:

```json
{
  "message": "Task created successfully !",
  "taskId": 1
}
```

---

#  Installation

## Frontend

```bash
cd frontend
npm install
npm run dev
```

## Backend

```bash
cd backend
npm install
npm run dev
```

---

#  Local Development

Frontend:

```bash
http://localhost:5173
```

Backend:

```bash
http://localhost:3001
```