# CampusConnect – College Problem-Solving Platform

CampusConnect is a full-stack **MERN** (`MongoDB`, `Express.js`, `React.js`, `Node.js`) web application that helps students report campus issues, ask questions in a community feed, share study notes, and recover lost items.

---

## Core Modules

1. **Complaint Management (`/complaints`)**
   - Submit complaints with title, description, category (`Wi-Fi`, `Classrooms`, `Library`, `Washrooms`, `Infrastructure`), and optional location.
   - Students track their own complaints through `Pending` → `In Progress` → `Resolved`.
   - Admins view all complaints, filter/search, add notes, and update statuses.
2. **Student Community (`/community`)**
   - Create posts/questions with categories and optional tags.
   - Like and comment on posts.
   - Edit/delete own posts; admins can remove inappropriate posts and comments.
   - Search by keyword or tag and filter by category or "My Posts".
3. **Notes Sharing (`/notes`)**
   - Upload study materials (`PDF`, `DOC`, `DOCX`, `PPT`, `PPTX`, `TXT`, up to 15 MB) using Multer.
   - Search by subject, title, or topic and filter by subject or "My Uploads".
   - Preview PDFs/text files inline, download files (tracks download count), and display uploader name and date.
   - Delete own uploads (admins can delete any upload).
4. **Lost & Found (`/lost-found`)**
   - Report lost items or post found items with name, description, location, date, contact note, and optional image (up to 5 MB).
   - Browse, search, and filter by type (`Lost`/`Found`), status (`Open`/`Recovered`), or "My Reports".
   - Contact the poster securely through the Contact Poster modal (authenticated users only).
   - Owners (or admins) can mark items as `Recovered` or reopen them.

---

## Tech Stack

- **Database:** MongoDB with Mongoose
- **Backend:** Node.js, Express.js, JWT, bcryptjs, Multer, CORS, dotenv
- **Frontend:** React.js, React Router, Fetch API, regular CSS (no Tailwind/Bootstrap/Redux/Firebase)

---

## Project Architecture

```text
FSD Project/
├── client/
│   ├── src/
│   │   ├── components/         # Reusable UI primitives (Button, Modal, Card, Badge, etc.)
│   │   ├── layouts/            # AppLayout, AuthLayout, Sidebar, Topbar
│   │   ├── modules/
│   │   │   ├── auth/           # Login, Register, Profile
│   │   │   ├── dashboard/      # Role-aware Student/Admin Dashboard
│   │   │   ├── complaints/     # Complaint Management module
│   │   │   ├── community/      # Student Community module
│   │   │   ├── notes/          # Notes Sharing module
│   │   │   ├── lostFound/      # Lost & Found module
│   │   │   └── registry.js     # Central frontend module registry
│   │   ├── context/            # AuthContext, ToastContext
│   │   ├── hooks/              # useAuth, useToast, useDebounce
│   │   ├── routes/             # AppRoutes, ProtectedRoute
│   │   ├── utils/              # Fetch API wrapper, constants, formatters, validators
│   │   ├── styles/             # Modular blue-and-white CSS theme
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── vite.config.js
└── server/
    ├── config/                 # env.js, db.js
    ├── middleware/             # auth, error, upload (Multer)
    ├── modules/
    │   ├── auth/               # User model, controller, routes
    │   ├── dashboard/          # Dashboard summary API
    │   ├── complaints/         # complaint.model.js, controller, routes
    │   ├── community/          # post.model.js, controller, routes
    │   ├── notes/              # note.model.js, controller, routes
    │   ├── lostFound/          # item.model.js, controller, routes
    │   └── index.js            # Central backend module registry
    ├── utils/                  # ApiError, asyncHandler, fileHelper, validators
    ├── uploads/
    │   ├── notes/
    │   └── lostFound/
    ├── seed.js                 # Optional demo data & accounts
    ├── server.js
    └── .env.example
```

---

## How to Run Locally

### Prerequisites
- **Node.js** v18+ (tested on v24)
- **MongoDB** running locally (`mongodb://127.0.0.1:27017`) **or** a MongoDB Atlas connection string

### 1. Configure & Start Backend (`server/`)

```bash
cd server
npm install
```

Copy `.env.example` to `.env` (if not already present) and configure:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/campusconnect
JWT_SECRET=your_long_random_secret_key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Optional: seed demo admin/student accounts and sample data:

```bash
npm run seed
```

Demo accounts created by `npm run seed`:
- **Admin:** `admin@campusconnect.edu` / `Password123!`
- **Student:** `ananya@campusconnect.edu` / `Password123!`
- **Student:** `rohan@campusconnect.edu` / `Password123!`

Start the API server:

```bash
npm run dev
```

API runs on `http://localhost:5000` (health check: `http://localhost:5000/api/health`).

### 2. Start Frontend (`client/`)

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and automatically proxies `/api` and `/uploads` requests to `http://localhost:5000`.

### 3. Production Build Check

```bash
cd client
npm run build
```

---

## Future Scalability

Both layers use a central module registry so new features (college announcements, event management, student mentorship, placements, messaging) can be added without modifying existing modules:

1. **Backend:** Create `server/modules/<feature>/` with model, controller, and routes, then add one entry to `server/modules/index.js`.
2. **Frontend:** Create `client/src/modules/<feature>/` with components, pages, and services, then add one entry to `client/src/modules/registry.js`. The sidebar navigation and router update automatically.
