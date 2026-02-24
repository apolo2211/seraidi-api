@echo off
echo ========================================
echo    SERAIDI - LANCEMENT RAPIDE
echo ========================================
echo.

echo [1/2] Démarrage du backend...
start cmd /k "cd /d C:\Users\WIN 10\SERAIDI\server && node app.js"
timeout /t 3

echo [2/2] Démarrage du frontend...
start cmd /k "cd /d C:\Users\WIN 10\SERAIDI\app && npx live-server --port=3000"

echo.
echo ✅ SERAIDI est lancé !
echo.
echo 🌐 Ouvrez votre navigateur sur : http://localhost:3000
echo 📡 API sur : http://localhost:5000
echo.
pause