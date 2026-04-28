# 🛠️ Development Guide & Troubleshooting

## Quick Commands

```bash
# Install dependencies
npm install

# Start server
npm start
# or
node server.js

# Check Node.js version
node --version

# Check npm version
npm --version
```

---

## ✅ Setup Checklist

- [ ] Node.js 24.14.1 or higher installed
- [ ] `npm install` completed successfully
- [ ] No errors in `npm install` output
- [ ] Port 3000 is available
- [ ] `server.js` file exists
- [ ] `thu_vien.html` file exists

---

## 🚀 Getting Started

### Method 1: Using Batch Scripts (Windows)

1. **Double-click `setup.bat`** to install dependencies
2. **Double-click `start.bat`** to start the server
3. Open browser: `http://localhost:3000/thu_vien.html`

### Method 2: Using Command Line

```bash
# Navigate to project directory
cd "d:\Application\Ki 2 nam 3\BTL CNPM"

# Install dependencies
npm install

# Start server
npm start
```

Server will start on: **http://localhost:3000**

---

## 🔧 Troubleshooting

### Issue 1: "node: command not found"
**Solution**: Node.js is not installed or not in PATH
- Download from https://nodejs.org/ (v24.14.1 or higher)
- Restart your computer after installation
- Verify: `node --version`

### Issue 2: "Port 3000 is already in use"
**Solution**: Change the port in `server.js`
```javascript
const PORT = 3001; // Change from 3000 to 3001
```
Then restart the server

### Issue 3: "Cannot find module 'express'"
**Solution**: Install dependencies
```bash
npm install
```

### Issue 4: CORS Error in Console
**Solution**: Make sure frontend is calling:
- `http://localhost:3000/api/...` ✅ Correct
- `http://127.0.0.1:3000/api/...` ❌ May cause issues

### Issue 5: "data" folder not found
**Solution**: The server creates this folder automatically on first run
- No manual action needed
- Files will be created in `data/` directory

### Issue 6: Server crashes after start
**Solution**: Check for errors in console
```bash
node server.js  # Run directly to see errors
```

---

## 📊 Monitoring Server

### Check if Server is Running
```bash
# Windows: Check port 3000
netstat -ano | findstr :3000

# If port 3000 is in use, you'll see:
# TCP    127.0.0.1:3000         0.0.0.0:0              LISTENING    [PID]
```

### Kill Process on Port 3000 (Windows)
```bash
# Replace [PID] with the actual process ID
taskkill /PID [PID] /F

# Example:
taskkill /PID 1234 /F
```

### View Server Logs
```bash
# Server outputs logs to console:
# - Login attempts
# - API requests
# - Data reads/writes
# - Errors
```

---

## 🔍 Testing API Endpoints

### Using Browser (Simple GET)
```
http://localhost:3000/api/books
http://localhost:3000/api/readers
http://localhost:3000/api/classes
```

### Using cURL (Command Line)

**Test Login**:
```bash
curl -X POST http://localhost:3000/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d {"username":"admin","password":"123456"}
```

**Test Get Books**:
```bash
curl http://localhost:3000/api/books
```

**Test Create Book**:
```bash
curl -X POST http://localhost:3000/api/books ^
  -H "Content-Type: application/json" ^
  -d {"title":"Test Book","author":"Test Author","total":5}
```

### Using Postman

1. Open Postman
2. Create new request
3. Set method: POST
4. URL: `http://localhost:3000/api/auth/login`
5. Headers: `Content-Type: application/json`
6. Body (raw):
```json
{
  "username": "admin",
  "password": "123456"
}
```
7. Click Send

---

## 📝 Data Management

### View/Edit Data Files
Data is stored in `data/` folder as JSON files:
- `data/users.json` - User accounts
- `data/books.json` - Book information
- `data/readers.json` - Reader profiles
- `data/borrows.json` - Borrow history
- `data/classes.json` - Classes

You can edit these files directly with any text editor.

### Reset Data
To reset all data:
1. Delete the `data/` folder
2. Restart the server
3. Server will recreate default data

### Backup Data
```bash
# Windows - Copy data folder to backup
xcopy data data_backup /E /I
```

---

## 🔐 Security Notes

### Current State (Development)
- ⚠️ Passwords stored in plain text
- ⚠️ No token-based authentication
- ⚠️ CORS allows all origins
- ⚠️ No rate limiting
- ⚠️ No input validation

### For Production
- Implement JWT tokens
- Hash passwords with bcrypt
- Add comprehensive input validation
- Implement rate limiting
- Restrict CORS origins
- Add request logging
- Use environment variables
- Enable HTTPS

---

## 📚 API Response Examples

### Success Response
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

### Error Response
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

## 🎯 Common Workflows

### Workflow 1: Add a Book
1. GET `/api/books` - View existing books
2. POST `/api/books` - Add new book
3. GET `/api/books` - Verify book was added

### Workflow 2: Create a Borrow Record
1. GET `/api/readers` - Find reader ID
2. GET `/api/books` - Find book ID
3. POST `/api/borrows` - Create borrow record
4. Book availability decreases automatically

### Workflow 3: Return a Book
1. GET `/api/borrows` - Find borrow record ID
2. PUT `/api/borrows/:id/return` - Mark as returned
3. Book availability increases automatically

---

## 🆘 Getting Help

### Check Logs
```bash
# Run server with visible output
node server.js
```

### Verify File Structure
```
BTL CNPM/
├── server.js                 ✓ Must exist
├── thu_vien.html            ✓ Must exist
├── package.json             ✓ Must exist
├── README.md
├── API_DOCUMENTATION.md
├── setup.bat
├── start.bat
├── config.example.js
└── data/                    ✓ Auto-created
    ├── users.json
    ├── books.json
    ├── readers.json
    ├── borrows.json
    └── classes.json
```

### Verify Node.js Setup
```bash
node --version      # Should be v24.14.1 or higher
npm --version       # Should be v10.0.0 or higher
npm list            # Show installed packages
```

---

## 💡 Development Tips

1. **Always check server is running before testing frontend**
   ```bash
   npm start
   ```

2. **Use separate terminals for server and testing**
   - Terminal 1: Server (npm start)
   - Terminal 2: Testing/Development

3. **Check browser console for errors**
   - F12 → Console tab
   - Look for network errors

4. **Test API endpoints before integrating with frontend**
   - Use Postman or cURL first
   - Verify response format

5. **Keep data files small**
   - Large JSON files slow down server
   - Consider pagination for large datasets

---

## 📞 Support Resources

- **Node.js Documentation**: https://nodejs.org/docs/
- **Express.js Documentation**: https://expressjs.com/
- **JSON Format**: https://www.json.org/
- **HTTP Status Codes**: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status

---

**Last Updated**: April 2024  
**Created for**: Library Management System v1.0  
**Environment**: Node.js 24.14.1, Express.js 4.18.2
