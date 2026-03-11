# Student Course Registration API

Simple Node.js + Express + MongoDB backend with a minimal React client.

Backend:
- Start: `npm install` then `npm run dev` (uses `.env` for `MONGO_URI`)
- Endpoints:
  - `POST /api/students` : create student
  - `GET /api/students` : list students
  - `GET /api/students/:id` : get student
  - `PUT /api/students/:id` : update student
  - `DELETE /api/students/:id` : delete student
  - `GET /api/students/search?course=Name` : search students by course

Client:
- A minimal React app in `client/` that consumes the API. Run `cd client && npm install && npm start`.
