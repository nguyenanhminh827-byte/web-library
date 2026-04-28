@echo off
REM Library Management System - Start Server
REM Run this file to start the server

echo.
echo ======================================================
echo   Library Management System - Starting Server
echo ======================================================
echo.

REM Check if Node.js is installed
node --version > nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo Please run setup.bat first
    pause
    exit /b 1
)

REM Check if node_modules exists
if not exist "node_modules" (
    echo [WARNING] Dependencies not installed!
    echo Running npm install...
    npm install
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to install dependencies!
        pause
        exit /b 1
    )
)

echo.
echo [INFO] Starting Library Management System Server...
echo.
echo Node.js Version:
node --version
echo.

REM Start the server
node server.js

pause
