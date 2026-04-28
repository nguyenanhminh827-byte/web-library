/**
 * Application Main Logic
 * Integrates frontend with Node.js backend API
 */

let serverConnected = false;
let useAPIMode = false;

// Initialize app
async function initializeApp() {
  // Check server connection
  try {
    const res = await fetch('http://localhost:3000/api/books', { method: 'GET' });
    if (res.ok) {
      serverConnected = true;
      useAPIMode = true;
      console.log('✅ Connected to backend server');
      showToast('✅ Kết nối server thành công!', 'success');
    }
  } catch (err) {
    serverConnected = false;
    useAPIMode = false;
    console.warn('⚠️ Cannot connect to backend, using local data mode');
    showToast('⚠️ Sử dụng chế độ local (không kết nối server)', 'info');
  }
}

/**
 * Override login function
 */
const originalDoLogin = window.doLogin;
window.doLogin = async function() {
  const u = document.getElementById('login-user').value.trim();
  const p = document.getElementById('login-pass').value;
  
  // Try API login first
  if (useAPIMode) {
    const result = await API.auth.login(u, p, currentRole);
    if (result.success) {
      currentUser = result.user;
      document.getElementById('login-err').style.display = 'none';
      document.getElementById('login-page').style.display = 'none';
      document.getElementById('app').style.display = 'flex';
      document.getElementById('sb-name').textContent = currentUser.name;
      const roleLabel = {
        admin: '👑 Quản trị viên',
        librarian: '👩‍💼 Thủ thư',
        reader: '📖 Độc giả'
      };
      document.getElementById('sb-role').textContent = roleLabel[currentUser.role];
      buildNav();
      navigate('dashboard');
      showToast(`👋 Chào mừng ${currentUser.name}!`, 'success');
      return;
    } else {
      document.getElementById('login-err').style.display = 'block';
      document.getElementById('login-err').textContent = result.message || 'Sai tên đăng nhập hoặc mật khẩu!';
      return;
    }
  }
  
  // Fallback to local data
  originalDoLogin.call(this);
};

/**
 * Override renderBooks
 */
const originalRenderBooks = window.renderBooks;
window.renderBooks = async function(data) {
  if (useAPIMode && !data) {
    const books = await API.books.getAll();
    originalRenderBooks.call(this, books);
  } else {
    originalRenderBooks.call(this, data);
  }
};

/**
 * Override renderReaders
 */
const originalRenderReaders = window.renderReaders;
window.renderReaders = async function(data) {
  if (useAPIMode && !data) {
    const readers = await API.readers.getAll();
    originalRenderReaders.call(this, readers);
  } else {
    originalRenderReaders.call(this, data);
  }
};

/**
 * Override renderLoans
 */
const originalRenderLoans = window.renderLoans;
window.renderLoans = async function(data) {
  if (useAPIMode && !data) {
    const borrows = await API.borrows.getAll();
    originalRenderLoans.call(this, borrows);
  } else {
    originalRenderLoans.call(this, data);
  }
};

/**
 * Override renderDashboard
 */
const originalRenderDashboard = window.renderDashboard;
window.renderDashboard = async function() {
  if (useAPIMode) {
    // Get stats from API
    const stats = await API.dashboard.stats();
    
    const overdue = stats.overdueBorrows || 0;
    const borrowing = stats.activeBorrows || 0;
    const isReader = currentUser.role === 'reader';
    
    if (isReader) {
      const myLoans = await API.borrows.getByReader(currentUser.id);
      const myOverdue = myLoans.filter(l => new Date(l.dueDate) < new Date()).length;
      
      const html = `
        <div class="stats-grid" style="grid-template-columns:repeat(3,1fr)">
          <div class="stat-card blue"><div class="ico">📚</div>
            <div class="val">${stats.totalBooks}</div><div class="lbl">Tổng sách thư viện</div></div>
          <div class="stat-card green"><div class="ico">📋</div>
            <div class="val">${myLoans.length}</div><div class="lbl">Sách đang mượn</div></div>
          <div class="stat-card ${myOverdue ? 'yellow' : 'green'}"><div class="ico">⏰</div>
            <div class="val">${myOverdue}</div><div class="lbl">Sách quá hạn</div></div>
        </div>
        <div class="card"><h3>📋 Sách đang mượn của tôi</h3>
          ${myLoans.length ? `<div class="table-wrap"><table>
            <tr><th>Mã phiếu</th><th>Tên sách</th><th>Ngày mượn</th><th>Hạn trả</th><th>Trạng thái</th></tr>
            ${myLoans.map(l => `<tr>
              <td>${l.id}</td><td>${l.bookTitle}</td><td>${l.borrowDate}</td><td>${l.dueDate}</td>
              <td>${statusBadge(l.status)}</td></tr>`).join('')}
          </table></div>` : '<div class="empty">📭 Chưa có sách nào đang mượn</div>'}
        </div>`;
      document.getElementById('content').innerHTML = html;
    } else {
      const html = `
        <div class="stats-grid">
          <div class="stat-card blue"><div class="ico">📚</div>
            <div class="val">${stats.totalBooks}</div><div class="lbl">Tổng đầu sách</div></div>
          <div class="stat-card green"><div class="ico">🪪</div>
            <div class="val">${stats.totalReaders}</div><div class="lbl">Tổng độc giả</div></div>
          <div class="stat-card purple"><div class="ico">📋</div>
            <div class="val">${borrowing}</div><div class="lbl">Đang mượn</div></div>
          <div class="stat-card yellow"><div class="ico">⚠️</div>
            <div class="val">${overdue}</div><div class="lbl">Quá hạn</div></div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
          <div class="card"><h3>📋 Phiếu mượn gần đây</h3>
            ${borrowing > 0 ? '<div class="empty">Chức năng thống kê đang phát triển</div>' : 
            '<div class="empty">📭 Không có phiếu mượn</div>'}
          </div>
          <div class="card"><h3>📚 Sách sắp hết</h3>
            <div class="empty">Chức năng thống kê đang phát triển</div>
          </div>
        </div>`;
      document.getElementById('content').innerHTML = html;
    }
  } else {
    originalRenderDashboard.call(this);
  }
};

/**
 * Override saveBook
 */
const originalSaveBook = window.saveBook;
window.saveBook = async function(id) {
  if (useAPIMode) {
    const qty = parseInt(document.getElementById('f-bqty').value) || 1;
    const obj = {
      title: document.getElementById('f-btitle').value,
      author: document.getElementById('f-bauthor').value,
      publisher: document.getElementById('f-bpub').value,
      year: parseInt(document.getElementById('f-byear').value) || 2024,
      category: document.getElementById('f-bgenre').value,
      isbn: document.getElementById('f-bisbn').value,
      total: qty,
      location: document.getElementById('f-bloc').value
    };
    
    if (!obj.title) {
      showToast('Vui lòng nhập tên sách!', 'error');
      return;
    }
    
    let result;
    if (id) {
      result = await API.books.update(id, obj);
    } else {
      result = await API.books.create(obj);
    }
    
    if (result.success) {
      closeModal();
      showToast(id ? 'Cập nhật sách thành công!' : 'Thêm sách thành công!', 'success');
      renderBooks();
    } else {
      showToast(result.message || 'Lỗi!', 'error');
    }
  } else {
    originalSaveBook.call(this, id);
  }
};

/**
 * Override deleteBook
 */
const originalDeleteBook = window.deleteBook;
window.deleteBook = async function(id) {
  if (!confirm('Xóa sách này?')) return;
  
  if (useAPIMode) {
    const result = await API.books.delete(id);
    if (result.success) {
      showToast('Đã xóa sách', 'success');
      renderBooks();
    } else {
      showToast(result.message || 'Lỗi!', 'error');
    }
  } else {
    originalDeleteBook.call(this, id);
  }
};

/**
 * Override saveReader
 */
const originalSaveReader = window.saveReader;
window.saveReader = async function(id) {
  if (useAPIMode) {
    const obj = {
      name: document.getElementById('f-rname').value,
      email: document.getElementById('f-remail').value,
      phone: document.getElementById('f-rphone').value,
      address: document.getElementById('f-raddr').value,
      class: document.getElementById('f-rtype').value
    };
    
    if (!obj.name || !obj.email) {
      showToast('Vui lòng nhập tên và email!', 'error');
      return;
    }
    
    let result;
    if (id) {
      result = await API.readers.update(id, obj);
    } else {
      result = await API.readers.create(obj);
    }
    
    if (result.success) {
      closeModal();
      showToast(id ? 'Cập nhật độc giả thành công!' : 'Thêm độc giả thành công!', 'success');
      renderReaders();
    } else {
      showToast(result.message || 'Lỗi!', 'error');
    }
  } else {
    originalSaveReader.call(this, id);
  }
};

/**
 * Override deleteReader
 */
const originalDeleteReader = window.deleteReader;
window.deleteReader = async function(id) {
  if (!confirm('Xóa độc giả này?')) return;
  
  if (useAPIMode) {
    const result = await API.readers.delete(id);
    if (result.success) {
      showToast('Đã xóa độc giả', 'success');
      renderReaders();
    } else {
      showToast(result.message || 'Lỗi!', 'error');
    }
  } else {
    originalDeleteReader.call(this, id);
  }
};

/**
 * Override saveLoan
 */
const originalSaveLoan = window.saveLoan;
window.saveLoan = async function(id) {
  if (useAPIMode) {
    const readerId = document.getElementById('f-lreader').value;
    const bookId = document.getElementById('f-lbook').value;
    const loanDate = document.getElementById('f-ldate').value;
    const days = parseInt(document.getElementById('f-ldays').value) || 21;
    
    const due = new Date(loanDate);
    due.setDate(due.getDate() + days);
    const dueDate = due.toISOString().slice(0, 10);
    
    const obj = {
      bookId: parseInt(bookId),
      readerId: parseInt(readerId),
      borrowDate: loanDate,
      dueDate: dueDate
    };
    
    if (id) {
      // Update not supported via API in demo, use local mode
      originalSaveLoan.call(this, id);
    } else {
      const result = await API.borrows.create(obj);
      
      if (result.success) {
        closeModal();
        showToast('Lập phiếu mượn thành công!', 'success');
        renderLoans();
      } else {
        showToast(result.message || 'Lỗi: ' + JSON.stringify(result), 'error');
      }
    }
  } else {
    originalSaveLoan.call(this, id);
  }
};

/**
 * Override returnBook
 */
const originalReturnBook = window.returnBook;
window.returnBook = async function(id) {
  if (!confirm('Xác nhận trả sách?')) return;
  
  if (useAPIMode) {
    const result = await API.borrows.return(id, new Date().toISOString().slice(0, 10));
    if (result.success) {
      showToast('Trả sách thành công!', 'success');
      renderLoans();
    } else {
      showToast(result.message || 'Lỗi!', 'error');
    }
  } else {
    originalReturnBook.call(this, id);
  }
};

/**
 * Helper: Show toast message
 */
function showToast(msg, type = 'success') {
  const el = document.createElement('div');
  el.className = `toast-item toast-${type}`;
  el.textContent = msg;
  document.getElementById('toast').appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

// Initialize on page load
window.addEventListener('DOMContentLoaded', initializeApp);
