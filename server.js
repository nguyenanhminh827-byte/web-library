/**
 * Backend Server for Library Management System
 * Node.js 24.14.1
 * Author: Library Management Team
 */

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

// Initialize Express app
const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.dirname(__filename)));

// ══════════════════════════════════════════════════════
// DATA STORAGE (File-based)
// ══════════════════════════════════════════════════════

const dataDir = path.join(__dirname, 'data');
const dbFiles = {
  users: path.join(dataDir, 'users.json'),
  books: path.join(dataDir, 'books.json'),
  readers: path.join(dataDir, 'readers.json'),
  borrows: path.join(dataDir, 'borrows.json'),
  classes: path.join(dataDir, 'classes.json')
};

// Create data directory if not exists
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize data files
const initializeData = () => {
  if (!fs.existsSync(dbFiles.users)) {
    fs.writeFileSync(dbFiles.users, JSON.stringify([
      { id: 1, username: 'admin', password: '123456', role: 'admin', name: 'Administrator' },
      { id: 2, username: 'librarian', password: '123456', role: 'librarian', name: 'Thủ thư chính' },
      { id: 3, username: 'reader', password: '123456', role: 'reader', name: 'Độc giả' }
    ], null, 2));
  }

  if (!fs.existsSync(dbFiles.books)) {
    fs.writeFileSync(dbFiles.books, JSON.stringify([
      {
        id: 1,
        title: 'Đắc Nhân Tâm',
        author: 'Dale Carnegie',
        isbn: '978-0-671-02693-8',
        category: 'Self-help',
        publisher: 'Simon & Schuster',
        year: 1936,
        total: 5,
        available: 3,
        location: 'A1-01'
      },
      {
        id: 2,
        title: 'Ngàn Lẻ Một Đêm',
        author: 'Unknown',
        isbn: '978-0-140-43951-0',
        category: 'Fairy Tales',
        publisher: 'Penguin Classics',
        year: 2008,
        total: 3,
        available: 2,
        location: 'A2-02'
      },
      {
        id: 3,
        title: 'Nước Ngoài',
        author: 'Jack Kerouac',
        isbn: '978-0-14-118260-0',
        category: 'Fiction',
        publisher: 'Penguin',
        year: 1997,
        total: 2,
        available: 1,
        location: 'B1-03'
      }
    ], null, 2));
  }

  if (!fs.existsSync(dbFiles.readers)) {
    fs.writeFileSync(dbFiles.readers, JSON.stringify([
      {
        id: 1,
        name: 'Nguyễn Văn A',
        email: 'nguyenvana@email.com',
        phone: '0912345678',
        address: 'Hà Nội',
        joinDate: '2024-01-15',
        class: 'A1',
        status: 'active'
      },
      {
        id: 2,
        name: 'Trần Thị B',
        email: 'tranthib@email.com',
        phone: '0987654321',
        address: 'TP.HCM',
        joinDate: '2024-02-20',
        class: 'B2',
        status: 'active'
      }
    ], null, 2));
  }

  if (!fs.existsSync(dbFiles.borrows)) {
    fs.writeFileSync(dbFiles.borrows, JSON.stringify([], null, 2));
  }

  if (!fs.existsSync(dbFiles.classes)) {
    fs.writeFileSync(dbFiles.classes, JSON.stringify([
      { id: 'A1', name: 'Lớp A1', createdAt: '2024-01-01' },
      { id: 'B2', name: 'Lớp B2', createdAt: '2024-01-01' },
      { id: 'C3', name: 'Lớp C3', createdAt: '2024-01-01' }
    ], null, 2));
  }
};

// File operations helper
const readData = (file) => {
  try {
    if (fs.existsSync(file)) {
      return JSON.parse(fs.readFileSync(file, 'utf8'));
    }
  } catch (error) {
    console.error(`Error reading ${file}:`, error);
  }
  return [];
};

const writeData = (file, data) => {
  try {
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error(`Error writing ${file}:`, error);
    return false;
  }
};

// Initialize data on startup
initializeData();

// ══════════════════════════════════════════════════════
// AUTHENTICATION ENDPOINTS
// ══════════════════════════════════════════════════════

app.post('/api/auth/login', (req, res) => {
  const { username, password, role } = req.body;

  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Username and password required' });
  }

  const users = readData(dbFiles.users);
  const user = users.find(u => u.username === username && u.password === password);

  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }

  if (role && user.role !== role) {
    return res.status(403).json({ success: false, message: 'Role mismatch' });
  }

  res.json({
    success: true,
    user: {
      id: user.id,
      username: user.username,
      name: user.name,
      role: user.role
    }
  });
});

app.post('/api/auth/logout', (req, res) => {
  res.json({ success: true, message: 'Logged out successfully' });
});

// ══════════════════════════════════════════════════════
// DASHBOARD STATISTICS
// ══════════════════════════════════════════════════════

app.get('/api/dashboard/stats', (req, res) => {
  const books = readData(dbFiles.books);
  const readers = readData(dbFiles.readers);
  const borrows = readData(dbFiles.borrows);
  const activeLoans = borrows.filter(b => !b.returnDate);

  res.json({
    totalBooks: books.reduce((sum, b) => sum + b.total, 0),
    totalReaders: readers.length,
    activeBorrows: activeLoans.length,
    overdueBorrows: activeLoans.filter(b => new Date(b.dueDate) < new Date()).length
  });
});

// ══════════════════════════════════════════════════════
// BOOK MANAGEMENT ENDPOINTS
// ══════════════════════════════════════════════════════

app.get('/api/books', (req, res) => {
  const books = readData(dbFiles.books);
  res.json(books);
});

app.get('/api/books/:id', (req, res) => {
  const books = readData(dbFiles.books);
  const book = books.find(b => b.id === parseInt(req.params.id));

  if (!book) {
    return res.status(404).json({ success: false, message: 'Book not found' });
  }

  res.json(book);
});

app.post('/api/books', (req, res) => {
  const { title, author, isbn, category, publisher, year, total, location } = req.body;

  if (!title || !author || !total) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }

  const books = readData(dbFiles.books);
  const newBook = {
    id: Math.max(...books.map(b => b.id), 0) + 1,
    title,
    author,
    isbn: isbn || '',
    category: category || 'Khác',
    publisher: publisher || '',
    year: year || new Date().getFullYear(),
    total: parseInt(total),
    available: parseInt(total),
    location: location || 'A1-01',
    createdAt: new Date().toISOString()
  };

  books.push(newBook);
  if (writeData(dbFiles.books, books)) {
    res.status(201).json({ success: true, book: newBook });
  } else {
    res.status(500).json({ success: false, message: 'Failed to create book' });
  }
});

app.put('/api/books/:id', (req, res) => {
  const books = readData(dbFiles.books);
  const index = books.findIndex(b => b.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Book not found' });
  }

  const { title, author, isbn, category, publisher, year, total, location } = req.body;
  books[index] = {
    ...books[index],
    title: title || books[index].title,
    author: author || books[index].author,
    isbn: isbn !== undefined ? isbn : books[index].isbn,
    category: category || books[index].category,
    publisher: publisher || books[index].publisher,
    year: year || books[index].year,
    total: total !== undefined ? parseInt(total) : books[index].total,
    location: location || books[index].location,
    updatedAt: new Date().toISOString()
  };

  if (writeData(dbFiles.books, books)) {
    res.json({ success: true, book: books[index] });
  } else {
    res.status(500).json({ success: false, message: 'Failed to update book' });
  }
});

app.delete('/api/books/:id', (req, res) => {
  const books = readData(dbFiles.books);
  const filteredBooks = books.filter(b => b.id !== parseInt(req.params.id));

  if (filteredBooks.length === books.length) {
    return res.status(404).json({ success: false, message: 'Book not found' });
  }

  if (writeData(dbFiles.books, filteredBooks)) {
    res.json({ success: true, message: 'Book deleted' });
  } else {
    res.status(500).json({ success: false, message: 'Failed to delete book' });
  }
});

// ══════════════════════════════════════════════════════
// READER MANAGEMENT ENDPOINTS
// ══════════════════════════════════════════════════════

app.get('/api/readers', (req, res) => {
  const readers = readData(dbFiles.readers);
  res.json(readers);
});

app.get('/api/readers/:id', (req, res) => {
  const readers = readData(dbFiles.readers);
  const reader = readers.find(r => r.id === parseInt(req.params.id));

  if (!reader) {
    return res.status(404).json({ success: false, message: 'Reader not found' });
  }

  res.json(reader);
});

app.post('/api/readers', (req, res) => {
  const { name, email, phone, address, class: readerClass } = req.body;

  if (!name || !email) {
    return res.status(400).json({ success: false, message: 'Name and email required' });
  }

  const readers = readData(dbFiles.readers);
  const newReader = {
    id: Math.max(...readers.map(r => r.id), 0) + 1,
    name,
    email,
    phone: phone || '',
    address: address || '',
    joinDate: new Date().toISOString().split('T')[0],
    class: readerClass || 'A1',
    status: 'active'
  };

  readers.push(newReader);
  if (writeData(dbFiles.readers, readers)) {
    res.status(201).json({ success: true, reader: newReader });
  } else {
    res.status(500).json({ success: false, message: 'Failed to create reader' });
  }
});

app.put('/api/readers/:id', (req, res) => {
  const readers = readData(dbFiles.readers);
  const index = readers.findIndex(r => r.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Reader not found' });
  }

  const { name, email, phone, address, class: readerClass, status } = req.body;
  readers[index] = {
    ...readers[index],
    name: name || readers[index].name,
    email: email || readers[index].email,
    phone: phone !== undefined ? phone : readers[index].phone,
    address: address !== undefined ? address : readers[index].address,
    class: readerClass || readers[index].class,
    status: status || readers[index].status
  };

  if (writeData(dbFiles.readers, readers)) {
    res.json({ success: true, reader: readers[index] });
  } else {
    res.status(500).json({ success: false, message: 'Failed to update reader' });
  }
});

app.delete('/api/readers/:id', (req, res) => {
  const readers = readData(dbFiles.readers);
  const filteredReaders = readers.filter(r => r.id !== parseInt(req.params.id));

  if (filteredReaders.length === readers.length) {
    return res.status(404).json({ success: false, message: 'Reader not found' });
  }

  if (writeData(dbFiles.readers, filteredReaders)) {
    res.json({ success: true, message: 'Reader deleted' });
  } else {
    res.status(500).json({ success: false, message: 'Failed to delete reader' });
  }
});

// ══════════════════════════════════════════════════════
// BORROWING MANAGEMENT ENDPOINTS
// ══════════════════════════════════════════════════════

app.get('/api/borrows', (req, res) => {
  const borrows = readData(dbFiles.borrows);
  const books = readData(dbFiles.books);
  const readers = readData(dbFiles.readers);

  const enrichedBorrows = borrows.map(b => ({
    ...b,
    bookTitle: books.find(book => book.id === b.bookId)?.title || 'Unknown',
    readerName: readers.find(r => r.id === b.readerId)?.name || 'Unknown'
  }));

  res.json(enrichedBorrows);
});

app.get('/api/borrows/reader/:readerId', (req, res) => {
  const borrows = readData(dbFiles.borrows);
  const books = readData(dbFiles.books);
  const readerBorrows = borrows.filter(b => b.readerId === parseInt(req.params.readerId));

  const enriched = readerBorrows.map(b => ({
    ...b,
    bookTitle: books.find(book => book.id === b.bookId)?.title || 'Unknown'
  }));

  res.json(enriched);
});

app.post('/api/borrows', (req, res) => {
  const { bookId, readerId, borrowDate, dueDate } = req.body;

  if (!bookId || !readerId) {
    return res.status(400).json({ success: false, message: 'Book and reader required' });
  }

  const books = readData(dbFiles.books);
  const book = books.find(b => b.id === parseInt(bookId));

  if (!book || book.available <= 0) {
    return res.status(400).json({ success: false, message: 'Book not available' });
  }

  const borrows = readData(dbFiles.borrows);
  const newBorrow = {
    id: Math.max(...borrows.map(b => b.id), 0) + 1,
    bookId: parseInt(bookId),
    readerId: parseInt(readerId),
    borrowDate: borrowDate || new Date().toISOString().split('T')[0],
    dueDate: dueDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    returnDate: null,
    status: 'borrowed'
  };

  // Update book availability
  const bookIndex = books.findIndex(b => b.id === parseInt(bookId));
  books[bookIndex].available--;

  borrows.push(newBorrow);

  if (writeData(dbFiles.borrows, borrows) && writeData(dbFiles.books, books)) {
    res.status(201).json({ success: true, borrow: newBorrow });
  } else {
    res.status(500).json({ success: false, message: 'Failed to create borrow record' });
  }
});

app.put('/api/borrows/:id/return', (req, res) => {
  const borrows = readData(dbFiles.borrows);
  const books = readData(dbFiles.books);
  const index = borrows.findIndex(b => b.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Borrow record not found' });
  }

  const returnDate = req.body.returnDate || new Date().toISOString().split('T')[0];
  borrows[index].returnDate = returnDate;
  borrows[index].status = 'returned';

  // Update book availability
  const bookIndex = books.findIndex(b => b.id === borrows[index].bookId);
  books[bookIndex].available++;

  if (writeData(dbFiles.borrows, borrows) && writeData(dbFiles.books, books)) {
    res.json({ success: true, borrow: borrows[index] });
  } else {
    res.status(500).json({ success: false, message: 'Failed to return book' });
  }
});

// ══════════════════════════════════════════════════════
// CLASS MANAGEMENT ENDPOINTS
// ══════════════════════════════════════════════════════

app.get('/api/classes', (req, res) => {
  const classes = readData(dbFiles.classes);
  res.json(classes);
});

app.post('/api/classes', (req, res) => {
  const { id, name } = req.body;

  if (!id || !name) {
    return res.status(400).json({ success: false, message: 'ID and name required' });
  }

  const classes = readData(dbFiles.classes);
  const newClass = {
    id,
    name,
    createdAt: new Date().toISOString().split('T')[0]
  };

  classes.push(newClass);
  if (writeData(dbFiles.classes, classes)) {
    res.status(201).json({ success: true, class: newClass });
  } else {
    res.status(500).json({ success: false, message: 'Failed to create class' });
  }
});

// ══════════════════════════════════════════════════════
// ERROR HANDLING
// ══════════════════════════════════════════════════════

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Endpoint not found' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ success: false, message: 'Server error' });
});

// ══════════════════════════════════════════════════════
// START SERVER
// ══════════════════════════════════════════════════════

app.listen(PORT, () => {
  console.log(`📚 Library Management Server running on http://localhost:${PORT}`);
  console.log(`📊 API Documentation: http://localhost:${PORT}/api`);
  console.log('✅ Server ready for requests');
});

module.exports = app;
