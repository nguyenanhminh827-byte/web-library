@echo off
REM Library Management System - Setup Script for Windows
REM Node.js 24.14.1

echo.
echo ======================================================
echo   Library Management System - Backend Setup
echo ======================================================
echo.

REM Check if Node.js is installed
node --version > nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo Please download and install Node.js 24.14.1 from:
    echo https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js is installed:
node --version

echo [OK] npm version:
npm --version

echo.
echo ======================================================
echo   Step 1: Installing dependencies...
echo ======================================================
echo.

npm install

if %errorlevel% neq 0 (
    echo [ERROR] Failed to install dependencies!
    pause
    exit /b 1
)

echo.
echo ======================================================
echo   Step 2: Setup Complete!
echo ======================================================
echo.
echo [SUCCESS] All dependencies installed successfully!
echo.
echo Next steps:
echo   1. Run the server:   npm start
echo   2. Open browser:     http://localhost:3000/thu_vien.html
echo   3. Login with:       admin / 123456
echo.
echo Port: 3000
echo.
pause
