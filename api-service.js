/**
 * API Service Module
 * Handles all communication with Node.js backend
 */

const API_URL = 'http://localhost:3000/api';

const API = {
  /**
   * Authentication
   */
  auth: {
    login: async (username, password, role) => {
      try {
        const res = await fetch(`${API_URL}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password, role })
        });
        return await res.json();
      } catch (err) {
        return { success: false, message: 'Lỗi kết nối server: ' + err.message };
      }
    },
    logout: async () => {
      try {
        const res = await fetch(`${API_URL}/auth/logout`, { method: 'POST' });
        return await res.json();
      } catch (err) {
        return { success: false };
      }
    }
  },

  /**
   * Dashboard
   */
  dashboard: {
    stats: async () => {
      try {
        const res = await fetch(`${API_URL}/dashboard/stats`);
        return await res.json();
      } catch (err) {
        console.error('Error fetching stats:', err);
        return { totalBooks: 0, totalReaders: 0, activeBorrows: 0, overdueBorrows: 0 };
      }
    }
  },

  /**
   * Books
   */
  books: {
    getAll: async () => {
      try {
        const res = await fetch(`${API_URL}/books`);
        return await res.json();
      } catch (err) {
        console.error('Error fetching books:', err);
        return [];
      }
    },
    getById: async (id) => {
      try {
        const res = await fetch(`${API_URL}/books/${id}`);
        return await res.json();
      } catch (err) {
        return null;
      }
    },
    create: async (bookData) => {
      try {
        const res = await fetch(`${API_URL}/books`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(bookData)
        });
        return await res.json();
      } catch (err) {
        return { success: false, message: err.message };
      }
    },
    update: async (id, bookData) => {
      try {
        const res = await fetch(`${API_URL}/books/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(bookData)
        });
        return await res.json();
      } catch (err) {
        return { success: false, message: err.message };
      }
    },
    delete: async (id) => {
      try {
        const res = await fetch(`${API_URL}/books/${id}`, {
          method: 'DELETE'
        });
        return await res.json();
      } catch (err) {
        return { success: false, message: err.message };
      }
    }
  },

  /**
   * Readers
   */
  readers: {
    getAll: async () => {
      try {
        const res = await fetch(`${API_URL}/readers`);
        return await res.json();
      } catch (err) {
        console.error('Error fetching readers:', err);
        return [];
      }
    },
    getById: async (id) => {
      try {
        const res = await fetch(`${API_URL}/readers/${id}`);
        return await res.json();
      } catch (err) {
        return null;
      }
    },
    create: async (readerData) => {
      try {
        const res = await fetch(`${API_URL}/readers`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(readerData)
        });
        return await res.json();
      } catch (err) {
        return { success: false, message: err.message };
      }
    },
    update: async (id, readerData) => {
      try {
        const res = await fetch(`${API_URL}/readers/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(readerData)
        });
        return await res.json();
      } catch (err) {
        return { success: false, message: err.message };
      }
    },
    delete: async (id) => {
      try {
        const res = await fetch(`${API_URL}/readers/${id}`, {
          method: 'DELETE'
        });
        return await res.json();
      } catch (err) {
        return { success: false, message: err.message };
      }
    }
  },

  /**
   * Borrows/Loans
   */
  borrows: {
    getAll: async () => {
      try {
        const res = await fetch(`${API_URL}/borrows`);
        return await res.json();
      } catch (err) {
        console.error('Error fetching borrows:', err);
        return [];
      }
    },
    getByReader: async (readerId) => {
      try {
        const res = await fetch(`${API_URL}/borrows/reader/${readerId}`);
        return await res.json();
      } catch (err) {
        return [];
      }
    },
    create: async (borrowData) => {
      try {
        const res = await fetch(`${API_URL}/borrows`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(borrowData)
        });
        return await res.json();
      } catch (err) {
        return { success: false, message: err.message };
      }
    },
    return: async (id, returnDate) => {
      try {
        const res = await fetch(`${API_URL}/borrows/${id}/return`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ returnDate })
        });
        return await res.json();
      } catch (err) {
        return { success: false, message: err.message };
      }
    }
  },

  /**
   * Classes
   */
  classes: {
    getAll: async () => {
      try {
        const res = await fetch(`${API_URL}/classes`);
        return await res.json();
      } catch (err) {
        return [];
      }
    },
    create: async (classData) => {
      try {
        const res = await fetch(`${API_URL}/classes`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(classData)
        });
        return await res.json();
      } catch (err) {
        return { success: false, message: err.message };
      }
    }
  }
};

// Check if server is running
async function checkServerConnection() {
  try {
    const res = await fetch(`${API_URL}/books`, { method: 'HEAD' });
    return res.ok;
  } catch (err) {
    return false;
  }
}

// Export for use in HTML
if (typeof module !== 'undefined' && module.exports) {
  module.exports = API;
}
