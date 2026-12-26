const express = require('express');
const app = express();
app.use(express.json());

let students = [
  { id: 1, name: 'Arun', course: 'CSD' },
  { id: 2, name: 'Priya', course: 'CSE' },
  { id: 3, name: 'Kavin', course: 'IT' }
];
let nextId = 4;
const valid = (body) => body && typeof body.name === 'string' && body.name.trim() && typeof body.course === 'string' && body.course.trim();
const missing = (res) => res.status(404).json({ message: 'Student not found' });

app.get('/', (req, res) => res.json({ message: 'Student API is running' }));
app.get('/students', (req, res) => res.json(students));
app.get('/students/:id', (req, res) => {
  const student = students.find(s => s.id === Number(req.params.id));
  if (!student) return missing(res);
  res.json(student);
});
app.post('/students', (req, res) => {
  if (!valid(req.body)) return res.status(400).json({ message: 'Name and course are required' });
  const { name, course } = req.body;
  const student = { id: nextId++, name, course };
  students.push(student);
  res.status(201).json(student);
});
app.put('/students/:id', (req, res) => {
  const student = students.find(s => s.id === Number(req.params.id));
  if (!student) return missing(res);
  if (!valid(req.body)) return res.status(400).json({ message: 'Name and course are required' });
  student.name = req.body.name;
  student.course = req.body.course;
  res.json(student);
});
app.delete('/students/:id', (req, res) => {
  const index = students.findIndex(s => s.id === Number(req.params.id));
  if (index === -1) return missing(res);
  students.splice(index, 1);
  res.json({ message: 'Student deleted successfully' });
});
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON' });
  res.status(err.status || 500).json({ message: 'Request failed' });
});
app.listen(3000, () => console.log('Server running at http://localhost:3000'));
