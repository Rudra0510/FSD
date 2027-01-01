import express from 'express';

const app = express();
app.use(express.json());

let nextId = 3;
let users = [
  { id: 1, name: 'Rudra', email: 'rudra@example.com' },
  { id: 2, name: 'Ravi', email: 'ravi@example.com' },
];

// GET: fetch all users
app.get('/users', (req, res) => {
  res.json(users);
});

// GET: fetch single user by ID
app.get('/users/:id', (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id));
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.json(user);
});

// POST: create a new user
app.post('/users', (req, res) => {
  const { name, email } = req.body || {};
  if (!name || !email) {
    return res.status(400).json({ message: 'Name and email are required' });
  }
  const user = { id: nextId++, name, email };
  users.push(user);
  res.status(201).json(user);
});

// PUT: update a user
app.put('/users/:id', (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id));
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  user.name = req.body?.name ?? user.name;
  user.email = req.body?.email ?? user.email;
  res.json({ message: 'User updated successfully', user });
});

// DELETE: delete a user
app.delete('/users/:id', (req, res) => {
  const index = users.findIndex((u) => u.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: 'User not found' });
  }
  users.splice(index, 1);
  res.json({ message: 'User deleted successfully' });
});

app.listen(8000, () => {
  console.log('Server is running on http://localhost:8000');
});