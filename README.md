# 📚 Library Management System - Backend API

Hệ thống quản lý thư viện - Backend Node.js 24.14.1

## 🚀 Quick Start

### 1. Yêu cầu hệ thống
- **Node.js**: v24.14.1 hoặc cao hơn
- **npm**: v10.0.0 hoặc cao hơn

### 2. Cài đặt dependencies

```bash
npm install
```

Các package được cài đặt:
- **express** (4.18.2) - Web framework
- **cors** (2.8.5) - Cross-Origin Resource Sharing
- **body-parser** (1.20.2) - Parse request bodies

### 3. Chạy server

```bash
npm start
```

hoặc

```bash
node server.js
```

Kết quả:
```
📚 Library Management Server running on http://localhost:3000
📊 API Documentation: http://localhost:3000/api
✅ Server ready for requests
```

### 4. Mở frontend

Dùng trình duyệt mở file `thu_vien.html` hoặc
```
http://localhost:3000/thu_vien.html
```

## 🔐 Tài khoản Demo

| Role | Username | Password |
|------|----------|----------|
| Admin | admin | 123456 |
| Librarian (Thủ thư) | librarian | 123456 |
| Reader (Độc giả) | reader | 123456 |

## 📊 API Endpoints

### Authentication
```
POST   /api/auth/login           - Đăng nhập
POST   /api/auth/logout          - Đăng xuất
```

### Dashboard
```
GET    /api/dashboard/stats      - Thống kê dashboard
```

### Books (Sách)
```
GET    /api/books                - Lấy danh sách sách
GET    /api/books/:id            - Lấy chi tiết sách
POST   /api/books                - Thêm sách mới
PUT    /api/books/:id            - Cập nhật sách
DELETE /api/books/:id            - Xóa sách
```

### Readers (Độc giả)
```
GET    /api/readers              - Lấy danh sách độc giả
GET    /api/readers/:id          - Lấy chi tiết độc giả
POST   /api/readers              - Thêm độc giả mới
PUT    /api/readers/:id          - Cập nhật độc giả
DELETE /api/readers/:id          - Xóa độc giả
```

### Borrowing (Mượn/Trả sách)
```
GET    /api/borrows              - Lấy danh sách mượn sách
GET    /api/borrows/reader/:id   - Lấy sách mượn của độc giả
POST   /api/borrows              - Mượn sách
PUT    /api/borrows/:id/return   - Trả sách
```

### Classes (Lớp học)
```
GET    /api/classes              - Lấy danh sách lớp
POST   /api/classes              - Thêm lớp mới
```

## 📝 Ví dụ Request/Response

### Login Request
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "123456",
    "role": "admin"
  }'
```

Response:
```json
{
  "success": true,
  "user": {
    "id": 1,
    "username": "admin",
    "name": "Administrator",
    "role": "admin"
  }
}
```

### Create Book Request
```bash
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Tôi Thích Đọc",
    "author": "Tác giả VN",
    "isbn": "978-0-123456-78-9",
    "category": "Education",
    "publisher": "NXB Kim Đồng",
    "year": 2024,
    "total": 10,
    "location": "A1-01"
  }'
```

### Borrow Book Request
```bash
curl -X POST http://localhost:3000/api/borrows \
  -H "Content-Type: application/json" \
  -d '{
    "bookId": 1,
    "readerId": 1,
    "borrowDate": "2024-04-22",
    "dueDate": "2024-05-22"
  }'
```

## 📂 Data Storage

Dữ liệu lưu trữ trong thư mục `data/`:
```
data/
├── users.json      - Tài khoản người dùng
├── books.json      - Thông tin sách
├── readers.json    - Thông tin độc giả
├── borrows.json    - Lịch sử mượn/trả sách
└── classes.json    - Danh sách lớp học
```

Dữ liệu sẽ được khởi tạo tự động khi server chạy lần đầu.

## 🛠️ Troubleshooting

### Port 3000 đã được sử dụng
Thay đổi PORT trong `server.js`:
```javascript
const PORT = 3001; // hoặc port khác
```

### Module not found error
```bash
# Xóa node_modules và cài lại
rm -rf node_modules package-lock.json
npm install
```

### CORS Error
Đảm bảo frontend đang gọi tới `http://localhost:3000`

## 📋 Features

✅ Authentication & Authorization  
✅ Book Management (CRUD)  
✅ Reader Management (CRUD)  
✅ Borrowing System  
✅ Class Management  
✅ Dashboard Statistics  
✅ File-based Data Storage  
✅ CORS Support  
✅ Error Handling  

## 🔄 Luồng Công Việc

1. **Đăng nhập** → Login thành công
2. **Xem thống kê** → Dashboard stats
3. **Quản lý sách** → CRUD books
4. **Quản lý độc giả** → CRUD readers
5. **Mượn/trả sách** → Borrowing management
6. **Quản lý lớp** → Class management

## 📞 Support

Nếu gặp lỗi, kiểm tra:
1. Node.js version: `node --version`
2. Port availability: `netstat -ano | findstr :3000` (Windows)
3. Dependencies: `npm ls`
4. Server logs

## 📄 License

MIT License

---

**Created**: April 2024  
**Node.js Version**: 24.14.1  
**Framework**: Express.js  
