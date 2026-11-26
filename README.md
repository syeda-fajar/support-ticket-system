


# Support Ticket App

A support ticket page built with **Node.js / Express** and **React (Vite)**.

## Running Locally

**Backend (port 3000):**
```bash
cd backend && npm install && node index.js

```

**Tests:**

```bash
cd backend && npm test

```

**Frontend (port 5173):**

```bash
cd frontend && npm install && npm run dev

```

## API Endpoints

* `GET /tickets` — Lists tickets newest first (supports `?status=OPEN` or `?status=CLOSED`).
* `POST /tickets` — Creates a ticket (`customerName`, `subject`, `message` required; returns `400` if missing or too long).
* `PATCH /tickets/:id` — Toggles status between `OPEN` and `CLOSED` (`404` if not found).

## AI tools used

- **Claude:** Reviewed my code and tests. 
- **Gemini:** helped with the React frontend and with looking up syntax and documentation.

## What I Would Improve With More Time

* **Database Persistence:** Swap the in-memory array for PostgreSQL or SQLite so tickets survive server restarts.
* **Ticket Details & Replies:** Click a row to view the full `message` body and post staff responses.
* **Pagination & Search:** Add search by customer/subject and pagination for larger ticket volumes.


## Preview

![Support Ticket Portal UI]<img width="1290" height="876" alt="Screenshot 2026-11-26 163127" src="https://github.com/user-attachments/assets/a8a4159d-9f6b-4409-b63d-3ca5f657568b" />
