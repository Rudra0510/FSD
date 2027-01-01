# FSD Workshop-I (25VA351) - JS-Sem3

Lab experiments and assignments for B.Tech III Semester Full Stack Development Workshop-I covering Node.js, Express.js, GraphQL, and MongoDB.

## Experiments Index

| Exp | Topic | Folder |
| --- | --- | --- |
| 1 | EventEmitter, DOM-like events, and Event Loop | `Eventmodule/` |
| 2 | CRUD operations on files using `fs` module | `FSMODULE/` |
| 3 | Basic HTTP server using `http.createServer()` | `HTTPMODULE/` |
| 4 | Basic GraphQL API using `express-graphql` | `graphql-demo/` |
| 5 | GET, POST, PUT, DELETE routes in Node.js | `REST API/` |
| 6 | Express.js server serving HTML files via `fs` | `Express-HTML/` |
| 7 | MongoDB setup (`studentDB.students`) | `Assignment/Experiment-7/` |
| 8 | MongoDB CRUD operations on `studentDB.students` | `Assignment/Experiment-8/` |
| 9 | Express + MongoDB Student REST API | `Assignment/Experiment-9/` |
| 10 | Clean MongoDB + Express GitHub-ready project | `Assignment/Experiment-10/` |

## Prerequisites
- Node.js v18+
- MongoDB (local `mongodb://127.0.0.1:27017` or MongoDB Atlas)

## Running an Experiment
```bash
cd <experiment-folder>
npm install   # if package.json lists dependencies
npm start
```

See [Assignment/Experiment-10/README.md](Assignment/Experiment-10/README.md) for the complete MongoDB + Express project setup and sample API requests.