@echo off
title SERAIDI
color 0A
echo ========================================
echo    SERAIDI - LANCEMENT RAPIDE
echo ========================================
echo.

start "Backend" cmd /k "cd /d C:\Users\WIN 10\SERAIDI\server && node app.js"
timeout /t 2 /nobreak >nul
start "Frontend" cmd /k "cd /d C:\Users\WIN 10\SERAIDI\app && npx live-server --port=3000"

echo.
echo ✅ Backend: http://localhost:5000
echo ✅ Frontend: http://localhost:3000
echo.
echo Si le bouton Test API ne fonctionne pas:
echo 1. Vérifiez la console du navigateur (F12)
echo 2. Assurez-vous que CORS est bien configuré
echo.
pause