@echo off
title SERAIDI
color 0A
echo ========================================
echo    SERAIDI - DÉMARRAGE
echo ========================================
echo.
echo [1/2] Démarrage du serveur MongoDB...
start "MongoDB" cmd /k "mongod --dbpath C:\data\db"
timeout /t 3 >nul

echo [2/2] Démarrage de l'application...
start "SERAIDI Backend" cmd /k "cd /d C:\Users\WIN 10\SERAIDI\server ^&^& node app.js"
timeout /t 3 >nul
start "SERAIDI Frontend" cmd /k "cd /d C:\Users\WIN 10\SERAIDI\app ^&^& npx live-server --port=3000 --open=index.html"

echo ✅ SERAIDI est lancé !
echo.
echo 📍 Backend : http://localhost:5000
echo 🌐 Frontend : http://localhost:3000
echo.
pause
