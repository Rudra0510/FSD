# Assignment 3 - Basic GraphQL API using Express

## Run
```bash
npm install
npm start
```
Open `http://localhost:4000/graphql`.

## Sample Queries
```graphql
{ hello }

{ students { id name course } }

{ student(id: "1") { name course } }
```

## Sample Mutation
```graphql
mutation {
  addStudent(name: "Rohan", course: "ECE") {
    id
    name
    course
  }
}
```
