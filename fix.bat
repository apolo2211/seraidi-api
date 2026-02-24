@echo off
echo ========================================
echo    SERAIDI - REPARATION RAPIDE
echo ========================================
echo.

echo [1/5] Arret des processus Node...
taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak >nul

echo [2/5] Nettoyage...
cd /d C:\Users\WIN 10\SERAIDI
if exist node_modules rmdir /s /q node_modules
if exist server\node_modules rmdir /s /q server\node_modules

echo [3/5] Creation du fichier .env...
echo PORT=5000 > server\.env
echo NODE_ENV=development >> server\.env
echo APP_VERSION=2.0.0 >> server\.env
echo CLIENT_URL=http://localhost:3000 >> server\.env

echo [4/5] Installation...
call npm install
cd server
call npm install
cd ..

echo [5/5] Lancement du serveur...
echo.
echo Appuyez sur Ctrl+C pour arreter
echo.
cd server
node app.js

pause