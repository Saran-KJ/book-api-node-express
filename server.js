const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Middleware
app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Parse JSON bodies

// In-memory book storage
let books = [
  { id: 1, title: "1984", author: "George Orwell" },
  { id: 2, title: "The Alchemist", author: "Paulo Coelho" }
];

// Health check route
app.get('/', (req, res) => {
  res.send('📚 Book API is running!');
});

// GET all books
app.get('/books', (req, res) => {
  res.status(200).json(books);
});

// POST a new book
app.post('/books', (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) {
    return res.status(400).json({ error: "Title and author are required" });
  }
  const newBook = {
    id: books.length ? books[books.length - 1].id + 1 : 1,
    title,
    author
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT update book by ID
app.put('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const { title, author } = req.body;
  const index = books.findIndex(book => book.id === bookId);

  if (index === -1) {
    return res.status(404).json({ error: "Book not found" });
  }

  if (!title || !author) {
    return res.status(400).json({ error: "Title and author are required" });
  }

  books[index] = { id: bookId, title, author };
  res.status(200).json(books[index]);
});

// DELETE book by ID
app.delete('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const initialLength = books.length;
  books = books.filter(book => book.id !== bookId);

  if (books.length === initialLength) {
    return res.status(404).json({ error: "Book not found" });
  }

  res.status(204).send();
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

module.exports = app; // For testing purposes
