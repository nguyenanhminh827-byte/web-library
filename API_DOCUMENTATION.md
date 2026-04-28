# 📚 Library Management System - API Documentation

**Base URL**: `http://localhost:3000`

**Version**: 1.0.0  
**Node.js**: 24.14.1  
**Framework**: Express.js 4.18.2

---

## 🔑 Authentication Endpoints

### 1. Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "123456",
  "role": "admin"
}
```

**Response** (200 OK):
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

**Error Responses**:
- 400: Username and password required
- 401: Invalid credentials
- 403: Role mismatch

---

### 2. Logout
```http
POST /api/auth/logout
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

## 📊 Dashboard Endpoints

### 1. Get Statistics
```http
GET /api/dashboard/stats
```

**Response** (200 OK):
```json
{
  "totalBooks": 10,
  "totalReaders": 25,
  "activeBorrows": 8,
  "overdueBorrows": 2
}
```

---

## 📖 Book Management Endpoints

### 1. Get All Books
```http
GET /api/books
```

**Response** (200 OK):
```json
[
  {
    "id": 1,
    "title": "Đắc Nhân Tâm",
    "author": "Dale Carnegie",
    "isbn": "978-0-671-02693-8",
    "category": "Self-help",
    "publisher": "Simon & Schuster",
    "year": 1936,
    "total": 5,
    "available": 3,
    "location": "A1-01",
    "createdAt": "2024-04-22T10:30:00.000Z"
  },
  ...
]
```

---

### 2. Get Book by ID
```http
GET /api/books/:id
```

**Example**: `GET /api/books/1`

**Response** (200 OK):
```json
{
  "id": 1,
  "title": "Đắc Nhân Tâm",
  "author": "Dale Carnegie",
  "isbn": "978-0-671-02693-8",
  "category": "Self-help",
  "publisher": "Simon & Schuster",
  "year": 1936,
  "total": 5,
  "available": 3,
  "location": "A1-01"
}
```

**Error Response** (404):
```json
{
  "success": false,
  "message": "Book not found"
}
```

---

### 3. Create Book
```http
POST /api/books
Content-Type: application/json

{
  "title": "Tôi Thích Đọc",
  "author": "Nguyễn Hữu Minh",
  "isbn": "978-604-67-5555-1",
  "category": "Education",
  "publisher": "NXB Kim Đồng",
  "year": 2024,
  "total": 15,
  "location": "B2-05"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "book": {
    "id": 4,
    "title": "Tôi Thích Đọc",
    "author": "Nguyễn Hữu Minh",
    "isbn": "978-604-67-5555-1",
    "category": "Education",
    "publisher": "NXB Kim Đồng",
    "year": 2024,
    "total": 15,
    "available": 15,
    "location": "B2-05",
    "createdAt": "2024-04-22T12:00:00.000Z"
  }
}
```

**Required Fields**: `title`, `author`, `total`  
**Optional Fields**: `isbn`, `category`, `publisher`, `year`, `location`

---

### 4. Update Book
```http
PUT /api/books/:id
Content-Type: application/json

{
  "title": "Đắc Nhân Tâm - Tái bản",
  "total": 6,
  "location": "A1-02"
}
```

**Example**: `PUT /api/books/1`

**Response** (200 OK):
```json
{
  "success": true,
  "book": {
    "id": 1,
    "title": "Đắc Nhân Tâm - Tái bản",
    "author": "Dale Carnegie",
    "isbn": "978-0-671-02693-8",
    "category": "Self-help",
    "publisher": "Simon & Schuster",
    "year": 1936,
    "total": 6,
    "available": 3,
    "location": "A1-02",
    "updatedAt": "2024-04-22T13:00:00.000Z"
  }
}
```

---

### 5. Delete Book
```http
DELETE /api/books/:id
```

**Example**: `DELETE /api/books/1`

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Book deleted"
}
```

---

## 👥 Reader Management Endpoints

### 1. Get All Readers
```http
GET /api/readers
```

**Response** (200 OK):
```json
[
  {
    "id": 1,
    "name": "Nguyễn Văn A",
    "email": "nguyenvana@email.com",
    "phone": "0912345678",
    "address": "Hà Nội",
    "joinDate": "2024-01-15",
    "class": "A1",
    "status": "active"
  },
  ...
]
```

---

### 2. Get Reader by ID
```http
GET /api/readers/:id
```

**Example**: `GET /api/readers/1`

**Response** (200 OK):
```json
{
  "id": 1,
  "name": "Nguyễn Văn A",
  "email": "nguyenvana@email.com",
  "phone": "0912345678",
  "address": "Hà Nội",
  "joinDate": "2024-01-15",
  "class": "A1",
  "status": "active"
}
```

---

### 3. Create Reader
```http
POST /api/readers
Content-Type: application/json

{
  "name": "Trần Thị C",
  "email": "tranthic@email.com",
  "phone": "0956789012",
  "address": "Đà Nẵng",
  "class": "B1"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "reader": {
    "id": 3,
    "name": "Trần Thị C",
    "email": "tranthic@email.com",
    "phone": "0956789012",
    "address": "Đà Nẵng",
    "joinDate": "2024-04-22",
    "class": "B1",
    "status": "active"
  }
}
```

**Required Fields**: `name`, `email`  
**Optional Fields**: `phone`, `address`, `class`

---

### 4. Update Reader
```http
PUT /api/readers/:id
Content-Type: application/json

{
  "phone": "0912345679",
  "status": "inactive"
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "reader": {
    "id": 1,
    "name": "Nguyễn Văn A",
    "email": "nguyenvana@email.com",
    "phone": "0912345679",
    "address": "Hà Nội",
    "joinDate": "2024-01-15",
    "class": "A1",
    "status": "inactive"
  }
}
```

---

### 5. Delete Reader
```http
DELETE /api/readers/:id
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Reader deleted"
}
```

---

## 📤 Borrowing Management Endpoints

### 1. Get All Borrows
```http
GET /api/borrows
```

**Response** (200 OK):
```json
[
  {
    "id": 1,
    "bookId": 1,
    "readerId": 1,
    "borrowDate": "2024-04-20",
    "dueDate": "2024-05-20",
    "returnDate": null,
    "status": "borrowed",
    "bookTitle": "Đắc Nhân Tâm",
    "readerName": "Nguyễn Văn A"
  },
  ...
]
```

---

### 2. Get Borrows by Reader
```http
GET /api/borrows/reader/:readerId
```

**Example**: `GET /api/borrows/reader/1`

**Response** (200 OK):
```json
[
  {
    "id": 1,
    "bookId": 1,
    "readerId": 1,
    "borrowDate": "2024-04-20",
    "dueDate": "2024-05-20",
    "returnDate": null,
    "status": "borrowed",
    "bookTitle": "Đắc Nhân Tâm"
  },
  ...
]
```

---

### 3. Create Borrow Record
```http
POST /api/borrows
Content-Type: application/json

{
  "bookId": 1,
  "readerId": 1,
  "borrowDate": "2024-04-22",
  "dueDate": "2024-05-22"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "borrow": {
    "id": 5,
    "bookId": 1,
    "readerId": 1,
    "borrowDate": "2024-04-22",
    "dueDate": "2024-05-22",
    "returnDate": null,
    "status": "borrowed"
  }
}
```

**Required Fields**: `bookId`, `readerId`  
**Optional Fields**: `borrowDate`, `dueDate` (default: 30 days from today)  
**Error**: Book not available (400)

---

### 4. Return Book
```http
PUT /api/borrows/:id/return
Content-Type: application/json

{
  "returnDate": "2024-05-15"
}
```

**Example**: `PUT /api/borrows/1/return`

**Response** (200 OK):
```json
{
  "success": true,
  "borrow": {
    "id": 1,
    "bookId": 1,
    "readerId": 1,
    "borrowDate": "2024-04-22",
    "dueDate": "2024-05-22",
    "returnDate": "2024-05-15",
    "status": "returned"
  }
}
```

**Optional Fields**: `returnDate` (default: today)

---

## 📚 Class Management Endpoints

### 1. Get All Classes
```http
GET /api/classes
```

**Response** (200 OK):
```json
[
  {
    "id": "A1",
    "name": "Lớp A1",
    "createdAt": "2024-01-01"
  },
  ...
]
```

---

### 2. Create Class
```http
POST /api/classes
Content-Type: application/json

{
  "id": "D4",
  "name": "Lớp D4"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "class": {
    "id": "D4",
    "name": "Lớp D4",
    "createdAt": "2024-04-22"
  }
}
```

**Required Fields**: `id`, `name`

---

## 🔍 Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Invalid credentials |
| 403 | Forbidden - Access denied |
| 404 | Not Found - Resource not found |
| 500 | Server Error - Internal server error |

---

## 📝 Data Models

### User Model
```json
{
  "id": 1,
  "username": "admin",
  "password": "123456",
  "role": "admin|librarian|reader",
  "name": "Administrator"
}
```

### Book Model
```json
{
  "id": 1,
  "title": "string",
  "author": "string",
  "isbn": "string",
  "category": "string",
  "publisher": "string",
  "year": 2024,
  "total": 5,
  "available": 3,
  "location": "string",
  "createdAt": "ISO8601"
}
```

### Reader Model
```json
{
  "id": 1,
  "name": "string",
  "email": "string",
  "phone": "string",
  "address": "string",
  "joinDate": "YYYY-MM-DD",
  "class": "string",
  "status": "active|inactive"
}
```

### Borrow Model
```json
{
  "id": 1,
  "bookId": 1,
  "readerId": 1,
  "borrowDate": "YYYY-MM-DD",
  "dueDate": "YYYY-MM-DD",
  "returnDate": "YYYY-MM-DD|null",
  "status": "borrowed|returned"
}
```

---

## 🧪 Testing with cURL

### Test Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"123456"}'
```

### Test Get Books
```bash
curl http://localhost:3000/api/books
```

### Test Create Book
```bash
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Cuốn Sách Mới",
    "author": "Tác giả",
    "total": 10
  }'
```

---

## 💡 Tips

1. **CORS Enabled**: All endpoints support cross-origin requests
2. **JSON Format**: All requests/responses are in JSON
3. **File-based Storage**: Data persists in `data/` directory
4. **No Authentication Required**: This demo version doesn't validate tokens
5. **Timestamps**: Use ISO8601 format for dates

---

**Last Updated**: April 2024  
**Created for**: Library Management System v1.0  
