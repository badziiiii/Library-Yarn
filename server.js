// server.js
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const app = express();
const PORT = 5000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// ⚠️ Move static after routes to avoid overriding EJS routes
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Temporary in-memory data
let users = [{ username: 'admin', password: '1234' }];
let books = [
  { title: 'To Kill a Mockingbird', author: 'Harper Lee', year: 1960 },
  { title: '1984', author: 'George Orwell', year: 1949 },
  { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', year: 1925 }
];

// ✅ Default route → Login page
app.get('/', (req, res) => {
  res.render('login', { title: 'Login - Library System', error: null });
});

// ✅ Handle login
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);

  if (user) {
    res.redirect('/view'); // Go to book list page
  } else {
    res.render('login', { title: 'Login - Library System', error: 'Invalid username or password!' });
  }
});

// ✅ Register page
app.get('/register', (req, res) => {
  res.render('register', { title: 'Register - Library System', error: null });
});

// ✅ Handle register
app.post('/register', (req, res) => {
  const { username, password } = req.body;
  const existingUser = users.find(u => u.username === username);

  if (existingUser) {
    res.render('register', { title: 'Register - Library System', error: 'Username already exists!' });
  } else {
    users.push({ username, password });
    res.redirect('/');
  }
});

// ✅ View books page
app.get('/view', (req, res) => {
  res.render('view', { title: 'Library Book List' });
});

// ✅ API route for books
app.get('/api/books', (req, res) => {
  res.json(books);
});

// ✅ Serve static files *after* routes
app.use(express.static(path.join(__dirname, 'public')));

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
