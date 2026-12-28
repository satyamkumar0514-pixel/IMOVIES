# IMovies — Online Movie Ticket Booking Website

Project layout follows the requested `frontend/` + `backend/` structure.

## Stack
- Frontend: React, Vite, CSS, Lucide icons
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose

## Folder structure
```text
imovies/
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── assets/
│       ├── context/
│       ├── services/
│       ├── App.jsx
│       ├── main.jsx
│       └── styles.css
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── .env.example
└── README.md
```

## Run the frontend
```bash
cd frontend
npm install
npm run dev
```
Vite usually serves the site at `http://localhost:5173`.

## Run the backend
1. Start MongoDB locally, or create a MongoDB Atlas database.
2. In a second terminal:
```bash
cd backend
npm install
```
3. Copy `.env.example` to `.env` and set `MONGODB_URI`, `CLIENT_URL`, and a strong `JWT_SECRET`.
4. Start the API:
```bash
npm run dev
```
API health check: `http://localhost:5000/api/health`  
Movie list: `http://localhost:5000/api/movies`

## Current implementation status
- React homepage, search, movie tabs, responsive layout: implemented with sample frontend data.
- Express server, MongoDB connection, health endpoint, and movie read APIs: starter implementation.
- Authentication/JWT, theatre/showtime management, seat locking, booking persistence, payments, and admin CRUD: not implemented yet.
- No live seat availability or confirmed ticket is provided by this starter.

Never commit your real `.env` file or expose database credentials/JWT secrets publicly.
