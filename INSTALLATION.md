# 🔧 Installation Guide - Windows

## 📋 Yêu Cầu Hệ Thống

- **OS**: Windows 10/11 (64-bit)
- **Node.js**: v24.14.1 hoặc cao hơn
- **npm**: v10.0.0 hoặc cao hơn
- **Ram**: Tối thiểu 512MB (khuyến nghị 2GB+)
- **Trình duyệt**: Chrome, Firefox, Edge, Safari (phiên bản mới nhất)

---

## 🚀 Hướng Dẫn Cài Đặt

### Bước 1: Cài Đặt Node.js

1. **Tải Node.js**
   - Truy cập: https://nodejs.org/
   - Download phiên bản **LTS** (Long Term Support) hoặc **v24.14.1+**
   - Chọn **64-bit Installer** cho Windows

2. **Cài Đặt**
   - Double-click file `node-v24.14.1-x64.msi`
   - Nhấp "Next" để tiếp tục
   - Chấp nhận License Agreement
   - Chọn thư mục cài đặt (mặc định: `C:\Program Files\nodejs`)
   - Đảm bảo "Add to PATH" được chọn ✅
   - Nhấp "Install"
   - Chờ cho tới khi hoàn tất

3. **Kiểm Tra Cài Đặt**
   - Mở **PowerShell** hoặc **Command Prompt**
   - Gõ lệnh:
     ```powershell
     node --version
     npm --version
     ```
   - Kết quả phải hiển thị phiên bản (vd: v24.14.1)

### Bước 2: Chuẩn Bị Dự Án

1. **Điều Hướng Tới Thư Mục Dự Án**
   ```powershell
   cd "d:\Application\Ki 2 nam 3\BTL CNPM"
   ```

2. **Kiểm Tra Tệp**
   - ✅ `server.js` - Backend code
   - ✅ `thu_vien.html` - Frontend code
   - ✅ `package.json` - Dependencies config
   - ✅ `api-service.js` - API client
   - ✅ `app.js` - Integration logic

### Bước 3: Cài Đặt Dependencies

```powershell
npm install
```

**Kỳ vọng:**
- Tệp `package.json` được đọc
- Thư mục `node_modules/` được tạo
- Các package được tải:
  - express (4.18.2)
  - cors (2.8.5)
  - body-parser (1.20.2)
- Kết thúc với "added X packages"

### Bước 4: Chạy Backend Server

**Option A: Sử dụng npm**
```powershell
npm start
```

**Option B: Sử dụng Node trực tiếp**
```powershell
node server.js
```

**Option C: Sử dụng batch script**
- Double-click `start.bat`

**Kỳ vọng:**
```
📚 Library Management Server running on http://localhost:3000
📊 API Documentation: http://localhost:3000/api
✅ Server ready for requests
```

✅ **Server đang chạy!** Không đóng cửa sổ này.

### Bước 5: Mở Frontend

**Option A: Sử dụng đường dẫn tuyệt đối**
1. Mở trình duyệt (Chrome, Firefox, Edge...)
2. Gõ vào thanh địa chỉ:
   ```
   http://localhost:3000/thu_vien.html
   ```
3. Nhấp Enter

**Option B: Mở file HTML trực tiếp**
1. Mở File Explorer
2. Điều hướng tới thư mục dự án
3. Double-click `thu_vien.html`

**Option C: Chạy index.html**
1. Điều hướng tới thư mục dự án
2. Double-click `index.html` để xem tài liệu
3. Click nút "🚀 Mở Ứng Dụng"

### Bước 6: Đăng Nhập

1. Chọn **Role**:
   - 👑 Admin (Quản trị)
   - 👩‍💼 Librarian (Thủ thư)
   - 📖 Reader (Độc giả)

2. Nhập Thông Tin:
   ```
   Username: admin
   Password: 123456
   ```

3. Nhấp **Đăng Nhập**

🎉 **Hoàn tất!** Bạn đã truy cập ứng dụng quản lý thư viện.

---

## 🔍 Kiểm Tra Thiết Lập

### Verify Node.js
```powershell
node --version      # v24.14.1 or higher
npm --version       # v10.0.0 or higher
npm list            # List installed packages
```

### Verify Server Connection
```powershell
# Terminal mới - gõ:
curl http://localhost:3000/api/books
# Nếu thấy JSON data ✅ OK
```

### Verify Files
```powershell
# Kiểm tra tệp tồn tại:
ls server.js
ls thu_vien.html
ls package.json
ls api-service.js
ls app.js
```

---

## 📂 Cấu Trúc Thư Mục

```
d:\Application\Ki 2 nam 3\BTL CNPM
├── 📄 server.js                   ← Backend API
├── 📄 thu_vien.html               ← Frontend UI
├── 📄 index.html                  ← Documentation Hub
├── 📄 api-service.js              ← API Client
├── 📄 app.js                      ← Integration
├── 📄 package.json                ← Dependencies
├── 📄 package-lock.json           ← Lock file (auto)
├── 📁 node_modules/               ← Packages (auto)
├── 📁 data/                       ← Database (auto)
│   ├── users.json
│   ├── books.json
│   ├── readers.json
│   ├── borrows.json
│   └── classes.json
├── 📖 Tài liệu:
│   ├── README.md                  ← Tổng quan
│   ├── QUICK_START.md             ← Bắt đầu nhanh
│   ├── API_DOCUMENTATION.md       ← API Reference
│   ├── DEVELOPMENT_GUIDE.md       ← Dev Guide
│   └── INSTALLATION.md            ← Hướng dẫn cài (file này)
└── 🔧 Scripts:
    ├── setup.bat                  ← Setup Windows
    └── start.bat                  ← Start Windows
```

---

## 🚨 Troubleshooting

### ❌ "node: command not found"

**Nguyên nhân**: Node.js chưa được cài đặt hoặc không trong PATH

**Giải pháp**:
1. Cài đặt Node.js từ https://nodejs.org/
2. Đảm bảo "Add to PATH" được chọn
3. Khởi động lại PowerShell/CMD
4. Gõ `node --version` lại

---

### ❌ "npm: command not found"

**Nguyên nhân**: npm chưa được cài đặt

**Giải pháp**:
1. npm được cài cùng Node.js
2. Cài đặt lại Node.js nếu cần
3. Kiểm tra: `npm --version`

---

### ❌ "npm install" fails

**Nguyên nhân**: Kết nối internet hoặc permission

**Giải pháp**:
```powershell
# Xóa cache npm
npm cache clean --force

# Cài lại
npm install
```

---

### ❌ "Port 3000 already in use"

**Nguyên nhân**: Port 3000 đã được sử dụng

**Giải pháp 1: Tìm process**
```powershell
netstat -ano | findstr :3000
# Nếu thấy PID, kill nó:
taskkill /PID [PID] /F
# Vd: taskkill /PID 1234 /F
```

**Giải pháp 2: Thay đổi port**
1. Mở `server.js`
2. Tìm dòng: `const PORT = 3000;`
3. Đổi thành: `const PORT = 3001;`
4. Chạy lại: `npm start`
5. Truy cập: `http://localhost:3001/thu_vien.html`

---

### ❌ "Cannot find module 'express'"

**Nguyên nhân**: Dependencies chưa được cài

**Giải pháp**:
```powershell
npm install
```

---

### ❌ Server starts nhưng frontend không kết nối

**Nguyên nhân**: CORS hoặc network issue

**Giải pháp**:
1. Kiểm tra server logs
2. Mở Browser Console (F12)
3. Kiểm tra Network tab
4. Đảm bảo frontend gọi `http://localhost:3000/api/...`

---

### ❌ Dữ liệu không lưu

**Nguyên nhân**: Server không chạy hoặc file permission

**Giải pháp**:
1. Đảm bảo server đang chạy
2. Kiểm tra thư mục `data/` tồn tại
3. Kiểm tra file permissions
4. Chạy PowerShell as Administrator nếu cần

---

## 💡 Tips

### 1. Chạy Server Trong Background
```powershell
# Mở PowerShell mới và chạy:
Start-Process powershell -ArgumentList '-NoExit -Command npm start'
```

### 2. Reset Dữ Liệu
```powershell
# Xóa thư mục data
Remove-Item -Recurse -Force data/

# Restart server
npm start
# Server sẽ tạo lại dữ liệu mặc định
```

### 3. Xem Server Logs
```powershell
# Server logs được in ở console
# Kiểm tra dòng như:
# ✅ API: GET /api/books
# ✅ API: POST /api/books
# ❌ Error: ...
```

### 4. Chạy Multiple Instances
```powershell
# Terminal 1: Server trên port 3000
npm start

# Terminal 2: Server trên port 3001
$env:PORT=3001; npm start
```

### 5. Kiểm Tra Kết Nối
```powershell
# Trong PowerShell:
curl http://localhost:3000/api/books

# Phải thấy JSON response, ví dụ:
# [{"id":1,"title":"..."}]
```

---

## 📖 Tài Liệu

Sau khi cài đặt xong:

1. **Quick Start**: [QUICK_START.md](QUICK_START.md)
2. **API Reference**: [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
3. **Dev Guide**: [DEVELOPMENT_GUIDE.md](DEVELOPMENT_GUIDE.md)
4. **README**: [README.md](README.md)
5. **Documentation Hub**: [index.html](index.html)

---

## ✅ Checklist Hoàn Tất

- [ ] Node.js 24.14.1+ được cài đặt
- [ ] npm được cài đặt
- [ ] `npm install` hoàn tất thành công
- [ ] `npm start` chạy server trên port 3000
- [ ] Frontend load từ `http://localhost:3000/thu_vien.html`
- [ ] Đăng nhập thành công với `admin / 123456`
- [ ] Dashboard hiển thị dữ liệu
- [ ] Thư mục `data/` được tạo với các JSON files

---

## 🎉 Hoàn Tất!

Chúc mừng! Bạn đã cài đặt thành công hệ thống quản lý thư viện.

**Tiếp theo**:
1. Khám phá các chức năng
2. Xem tài liệu API
3. Phát triển và tùy chỉnh

---

## 📞 Hỗ Trợ

Nếu gặp vấn đề:
1. Xem phần Troubleshooting trên
2. Kiểm tra [DEVELOPMENT_GUIDE.md](DEVELOPMENT_GUIDE.md)
3. Xem Browser Console (F12)
4. Kiểm tra server logs

---

**Version**: 1.0.0  
**Created**: April 2024  
**Node.js**: 24.14.1  
**Framework**: Express.js 4.18.2
