# Assignment 2 - RESTful API with Express and MongoDB (CRUD)

## Run
```bash
npm install
npm start
```

## Endpoints
| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/students` | Add a student |
| GET | `/students` | Get all students |
| GET | `/students/:id` | Get one student |
| PUT | `/students/:id` | Update a student |
| DELETE | `/students/:id` | Delete a student |

## Sample JSON Body
```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "rollno": 101
}
```
