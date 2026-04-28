/**
 * Configuration Template for Library Management System
 * Rename this to config.js to use custom settings
 */

module.exports = {
  // Server Configuration
  server: {
    port: 3000,
    host: 'localhost',
    env: 'development' // development | production
  },

  // Database Configuration
  database: {
    type: 'file', // file | mongodb | mysql
    dataDir: './data',
    files: {
      users: 'users.json',
      books: 'books.json',
      readers: 'readers.json',
      borrows: 'borrows.json',
      classes: 'classes.json'
    }
  },

  // Default Users
  defaultUsers: [
    {
      id: 1,
      username: 'admin',
      password: '123456',
      role: 'admin',
      name: 'Administrator'
    },
    {
      id: 2,
      username: 'librarian',
      password: '123456',
      role: 'librarian',
      name: 'Thủ thư chính'
    },
    {
      id: 3,
      username: 'reader',
      password: '123456',
      role: 'reader',
      name: 'Độc giả'
    }
  ],

  // Borrowing Rules
  borrowing: {
    defaultDays: 30,
    maxBooksPerReader: 5,
    finePerDay: 5000 // VND
  },

  // CORS Configuration
  cors: {
    origin: '*',
    credentials: true
  },

  // Logging
  logging: {
    level: 'info', // info | debug | error | warn
    format: 'combined'
  },

  // Validation Rules
  validation: {
    book: {
      titleMinLength: 3,
      authorMinLength: 2
    },
    reader: {
      nameMinLength: 3,
      emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    }
  }
};
