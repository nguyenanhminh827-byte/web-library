# 🚀 Quick Start - Hệ Thống Quản Lý Thư Viện

## ⚡ Bước 1: Chuẩn Bị

Đảm bảo bạn đã cài đặt:
- ✅ **Node.js 24.14.1** - Download từ https://nodejs.org/

Kiểm tra:
```powershell
node --version    # Phải ≥ 24.14.1
npm --version     # Phải ≥ 10.0.0
```

---

## 🔧 Bước 2: Cài Đặt Dependencies

Mở **PowerShell** hoặc **Command Prompt** và chạy:

```powershell
# Điều hướng tới thư mục dự án
cd "d:\Application\Ki 2 nam 3\BTL CNPM"

# Cài đặt các package cần thiết
npm install
```

**Kết quả**: Thư mục `node_modules/` sẽ được tạo

---

## 🚀 Bước 3: Chạy Backend Server

**Option A: Dùng npm**
```powershell
npm start
```

**Option B: Dùng Node trực tiếp**
```powershell
node server.js
```

**Option C: Dùng batch script (Windows)**
- Double-click file `start.bat`

**Kết quả: Server chạy trên http://localhost:3000**

```
📚 Library Management Server running on http://localhost:3000
📊 API Documentation: http://localhost:3000/api
✅ Server ready for requests
```

---

## 🌐 Bước 4: Mở Frontend

**Option A: Dùng đường dẫn tuyệt đối**
```
http://localhost:3000/thu_vien.html
```

**Option B: Mở file HTML trực tiếp**
- Tìm file `thu_vien.html`
- Double-click để mở trong trình duyệt

---

## 🔐 Bước 5: Đăng Nhập

Chọn role và nhập thông tin:

| Role | Username | Password | Chức năng |
|------|----------|----------|----------|
| 👑 Admin | `admin` | `123456` | Quản trị toàn bộ hệ thống |
| 👩‍💼 Thủ thư | `librarian` | `123456` | Quản lý sách, độc giả, mượn/trả |
| 📖 Độc giả | `reader` | `123456` | Xem sách, lịch mượn của bản thân |

---

## ✨ Chế Độ Hoạt Động

### 🔌 Chế Độ API (Kết nối Backend)

Khi server Node.js chạy:
- ✅ Tất cả dữ liệu được lưu trữ trên server
- ✅ Các thay đổi được lưu vào file `data/`
- ✅ Tất cả CRUD operations gọi API

**Dấu hiệu**: Hiện thông báo "✅ Kết nối server thành công!" khi đăng nhập

### 📱 Chế Độ Local (Không có Backend)

Khi server không chạy:
- ℹ️ Dữ liệu được lưu trong bộ nhớ (sẽ mất khi F5 trang)
- ℹ️ Có thể demo các chức năng basic
- ℹ️ Hiện thông báo "⚠️ Sử dụng chế độ local"

---

## 📂 Cấu Trúc Thư Mục

```
BTL CNPM/
├── 📄 server.js              ← Backend Node.js
├── 📄 thu_vien.html          ← Frontend Web UI
├── 📄 api-service.js         ← API Client
├── 📄 app.js                 ← App Integration
├── 📄 package.json           ← Dependencies
├── 📄 README.md              ← Tài liệu chi tiết
├── 📄 API_DOCUMENTATION.md   ← API Reference
├── 📄 DEVELOPMENT_GUIDE.md   ← Hướng dẫn phát triển
├── 📁 data/                  ← Database (tự động tạo)
│   ├── users.json
│   ├── books.json
│   ├── readers.json
│   ├── borrows.json
│   └── classes.json
├── 🔧 setup.bat              ← Script cài đặt (Windows)
└── 🔧 start.bat              ← Script chạy (Windows)
```

---

## 🎯 Chức Năng Chính

### 👑 Admin
- 📊 Xem Dashboard
- 👥 Quản lý tài khoản người dùng
- 🪪 Quản lý độc giả
- 📚 Quản lý sách
- 📋 Quản lý phiếu mượn/trả
- 📈 Xem báo cáo thống kê

### 👩‍💼 Thủ Thư
- 📊 Xem Dashboard
- 🪪 Quản lý độc giả
- 📚 Quản lý sách
- 📋 Quản lý phiếu mượn/trả
- 📈 Xem báo cáo

### 📖 Độc Giả
- 📊 Xem trang chủ
- 📚 Tìm kiếm sách
- 📋 Xem sách đang mượn
- ⚙️ Quản lý tài khoản

---

## 🐛 Troubleshooting

### ❌ "Port 3000 already in use"
**Giải pháp**: Thay đổi port trong `server.js`
```javascript
const PORT = 3001; // Thay từ 3000 thành 3001
```

### ❌ "Cannot find module 'express'"
**Giải pháp**: Chạy lại cài đặt
```powershell
npm install
```

### ❌ "Connection refused"
**Giải pháp**:
1. Đảm bảo server.js đang chạy
2. Kiểm tra port: `netstat -ano | findstr :3000`
3. F5 refresh lại trang web

### ❌ "Page loads but no data"
**Giải pháp**:
1. Mở Browser Console (F12)
2. Kiểm tra tab Network để xem API calls
3. Kiểm tra server logs

---

## 📞 Testing API

Kiểm tra API hoạt động:

```powershell
# Test API endpoint
curl http://localhost:3000/api/books

# Test login
curl -X POST http://localhost:3000/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{""username"":""admin"",""password"":""123456""}"
```

---

## 💾 Dữ Liệu Demo

Server tự động tạo dữ liệu demo:

### Users (Người dùng)
- Admin, Librarian, Reader

### Books (Sách)
- Lập trình Python (5 quyển, 3 sẵn có)
- Cấu trúc dữ liệu & Giải thuật (8 quyển, 6 sẵn có)
- Machine Learning cơ bản (4 quyển, 2 sẵn có)
- ...

### Readers (Độc giả)
- Lê Văn Đọc (DG001)
- Phạm Thị Mai (DG002)
- Hoàng Minh Tuấn (DG003)

### Borrows (Phiếu mượn)
- 3 phiếu mượn mẫu

---

## ✅ Kiểm Tra Setup

```powershell
# 1. Kiểm tra Node.js
node --version

# 2. Kiểm tra npm packages
npm list

# 3. Kiểm tra server
node server.js
# Nếu thấy "Library Management Server running..." ✅ OK

# 4. Kiểm tra API (terminal mới)
curl http://localhost:3000/api/books
# Nếu thấy JSON data ✅ OK
```

---

## 🎓 Các Tác Vụ Phổ Biến

### Thêm sách mới
1. Đăng nhập Admin/Librarian
2. Click menu "📚 Quản lý sách"
3. Click "📚 + Thêm sách"
4. Nhập thông tin sách
5. Click "Thêm sách"

### Lập phiếu mượn
1. Click menu "📋 Quản lý mượn/trả"
2. Click "📋 + Lập phiếu mượn"
3. Chọn độc giả
4. Chọn sách
5. Nhập ngày mượn
6. Click "Lập phiếu mượn"

### Trả sách
1. Click menu "📋 Quản lý mượn/trả"
2. Tìm phiếu mượn
3. Click nút "↩️ Trả"
4. Xác nhận

---

## 📊 Trang Dashboard

Hiển thị:
- 📚 Tổng số sách
- 🪪 Tổng độc giả
- 📋 Phiếu mượn hoạt động
- ⚠️ Sách quá hạn
- 📈 Biểu đồ thống kê

---

## 🔄 Dữ Liệu Persistent

Dữ liệu được lưu trong thư mục `data/`:
- `users.json` - Tài khoản
- `books.json` - Danh mục sách
- `readers.json` - Hồ sơ độc giả
- `borrows.json` - Phiếu mượn/trả
- `classes.json` - Lớp học

**Để reset dữ liệu:**
```powershell
# Xóa folder data
Remove-Item -Recurse -Force data/

# Khởi động lại server
node server.js
# Server sẽ tạo lại dữ liệu mặc định
```

---

## 📖 Tài Liệu Chi Tiết

- 📘 [README.md](README.md) - Giới thiệu và hướng dẫn
- 📗 [API_DOCUMENTATION.md](API_DOCUMENTATION.md) - Chi tiết tất cả API endpoints
- 📕 [DEVELOPMENT_GUIDE.md](DEVELOPMENT_GUIDE.md) - Hướng dẫn phát triển

---

## 🎉 Xong!

Bạn đã thiết lập thành công hệ thống quản lý thư viện!

**Truy cập**: http://localhost:3000/thu_vien.html  
**Server**: http://localhost:3000  
**API Docs**: [API_DOCUMENTATION.md](API_DOCUMENTATION.md)

---

**Version**: 1.0.0  
**Node.js**: 24.14.1  
**Created**: April 2024
