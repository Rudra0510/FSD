# Assignment 5 - Final MERN Stack Project (CampusConnect)

CampusConnect is a full-stack **MERN** (MongoDB, Express.js, React.js, Node.js) web application for solving common college campus problems.

## Submission Links
- **Live Deployment (Vercel):** https://campusconnect-fsd.vercel.app
- **GitHub Repository:** https://github.com/Rudra0510/FSD
- **Project Source Folder:** `FSD-Project/`

## Features
- **Authentication & Profiles:** Register, login, JWT-protected routes, role-based access (`student` / `admin`), profile editing, and password change.
- **Dashboard:** Role-aware statistics and recent activity feed.
- **Complaint Management:** Submit complaints, filter/search, track status (`Pending` → `In Progress` → `Resolved`), and admin resolution notes.
- **Student Community:** Create posts/questions, search/filter by tag or category, like, and comment.
- **Notes Sharing:** Upload, search, preview, and download study materials with download counts.
- **Lost & Found:** Report lost/found items with optional images, contact posters securely, and mark items recovered.
- **Admin Users Management:** Admin-only `/users` view with search, role filtering, counts, and role switching.

## Tech Stack
- **Database:** MongoDB Atlas with Mongoose
- **Backend:** Node.js, Express.js, JWT, bcryptjs, Multer, CORS, dotenv
- **Frontend:** React.js, React Router, Fetch API, Vite, modular CSS

## Setup Locally
```bash
# Backend
cd FSD-Project/server
npm install
cp .env.example .env   # configure MONGO_URI and JWT_SECRET
npm run dev

# Frontend (new terminal)
cd FSD-Project/client
npm install
npm run dev
```

## Evaluation Checklist
| Criteria | Evidence |
| --- | --- |
| MERN implementation | React frontend + Express/Node backend + MongoDB Atlas (`FSD-Project/`) |
| Functionality | Auth, Dashboard, Complaints, Community, Notes, Lost & Found, Admin Users |
| Deployment | Live at https://campusconnect-fsd.vercel.app |
| GitHub | https://github.com/Rudra0510/FSD (160+ commits) |
| README | Documented setup, stack, features, and live links |
| Submission | Both GitHub repository URL and live Vercel URL included |
