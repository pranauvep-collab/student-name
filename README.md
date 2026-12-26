# Student REST API

A simple Express.js CRUD API with in-memory student records.

## Run locally

Install Node.js, open this folder in VS Code, and run:

```bash
npm install
npm start
```

Server: http://localhost:3000

| Method | Endpoint | Action |
| --- | --- | --- |
| GET | /students | List students |
| GET | /students/:id | Get one student |
| POST | /students | Create student |
| PUT | /students/:id | Update student |
| DELETE | /students/:id | Delete student |

POST and PUT JSON body:

```json
{"name":"Rahul","course":"CSD"}
```

Responses: 200 success, 201 created, 400 invalid input, 404 missing record. Data resets on restart.
