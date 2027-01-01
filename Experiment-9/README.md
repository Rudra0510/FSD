# Experiment 9 - Express & MongoDB REST API

## Setup
```bash
npm install
npm start
```

Server connects to `mongodb://127.0.0.1:27017/studentDB` and listens on port `5000`.

## Endpoints
| Method | Route | Description |
| --- | --- | --- |
| POST | `/students` | Add a new student |
| GET | `/students` | Retrieve all students |
| GET | `/students/:id` | Retrieve a single student |
| PUT | `/students/:id` | Update a student by ID |
| DELETE | `/students/:id` | Delete a student by ID |