# Experiment 10 - MongoDB + Express Project on GitHub

Clean, modular Express.js + MongoDB REST API structured for GitHub version control.

## Folder Structure
```text
Experiment-10/
├── config/
│   └── db.js
├── controllers/
│   └── studentController.js
├── middleware/
│   └── errorHandler.js
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Setup
```bash
npm install
cp .env.example .env
npm start
```

Configure `.env`:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/studentDB
```

## API Endpoints
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Check API status |
| POST | `/api/students` | Add a new student |
| GET | `/api/students` | Get all students (supports `?course=` and `?minAge=`) |
| GET | `/api/students/:id` | Get a student by ID |
| PUT | `/api/students/:id` | Update a student by ID |
| DELETE | `/api/students/:id` | Delete a student by ID |

## Sample Requests
```bash
# Create
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Rahul","rollNo":101,"age":21,"course":"CSE"}'

# Read all
curl http://localhost:5000/api/students

# Filter by age > 20
curl "http://localhost:5000/api/students?minAge=20"
```