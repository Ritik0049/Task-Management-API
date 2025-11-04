# Task Management API (Mini Project)

A small RESTful API using Node.js + Express. Data is stored in-memory and persisted to `src/data/tasks.json` for simplicity.

## Requirements
- Node 18+
- npm

## Install
1. npm install
2. npm run dev  # uses nodemon
   or
   npm start

Server runs at http://localhost:3000

## Endpoints
- GET /api/tasks
  - Query: status, priority, sortBy (dueDate|createdAt)
- GET /api/tasks/:taskId
- POST /api/tasks
  - Body: title (required), description, status, priority, dueDate, tags
- PATCH /api/tasks/:taskId
  - Partial update
- PUT /api/tasks/:taskId
  - Full replace
- DELETE /api/tasks/:taskId

## Notes
- Validation via `express-validator`
- Basic logging with `morgan`
- IDs created with `uuid`
- Example data in `src/data/tasks.json`
