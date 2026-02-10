const express = require('express');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = 3001;

// Mock Data
const users = [
    { id: 1, name: 'Alice', email: 'alice@example.com', role: 'admin' },
    { id: 2, name: 'Bob', email: 'bob@example.com', role: 'user' },
    { id: 3, name: 'Charlie', email: 'charlie@example.com', role: 'user' }
];

// Helper to log requests
app.use((req, res, next) => {
    console.log(`[User Service] ${req.method} ${req.url}`);
    next();
});

// Endpoints
app.get('/', (req, res) => res.send('User Service is up!'));

app.get('/profile', (req, res) => {
    // In real app, we decode token here too to know who asks, or Gateway passes userId header
    const userId = req.headers['x-user-id'] || 1;
    const user = users.find(u => u.id == userId);
    res.json(user || { error: 'User not found' });
});

app.get('/all', (req, res) => res.json(users));

app.get('/:id', (req, res) => {
    const user = users.find(u => u.id == req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
});

app.post('/register', (req, res) => {
    const newUser = { id: users.length + 1, ...req.body };
    users.push(newUser);
    res.status(201).json({ message: 'User registered', user: newUser });
});

// Validates creds and returns a token (In real world, this service generates JWT)
// For this demo, we assume this service generates the token
const jwt = require('jsonwebtoken');
const SECRET_KEY = 'supersecretkey'; // Shared with Gateway

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    // Mock check
    if (username === 'admin' && password === 'admin') {
        const token = jwt.sign({ id: 1, role: 'admin' }, SECRET_KEY, { expiresIn: '1h' });
        return res.json({ token });
    }
    res.status(401).json({ error: 'Invalid credentials' });
});

app.put('/:id', (req, res) => res.json({ message: `User ${req.params.id} updated`, data: req.body }));

app.delete('/:id', (req, res) => res.json({ message: `User ${req.params.id} deleted` }));

app.get('/:id/roles', (req, res) => res.json({ roles: ['user', 'editor'] }));

app.post('/:id/roles', (req, res) => res.json({ message: 'Role assigned' }));

app.get('/search', (req, res) => {
    const q = req.query.q;
    const results = users.filter(u => u.name.toLowerCase().includes(q?.toLowerCase()));
    res.json(results);
});

app.get('/:id/activity', (req, res) => res.json({ activity: ['login', 'view_page', 'logout'] }));

app.post('/logout', (req, res) => res.json({ message: 'Logged out' }));

app.post('/password-reset', (req, res) => res.json({ message: 'Password reset link sent' }));

app.listen(PORT, () => console.log(`User Service running on port ${PORT}`));
