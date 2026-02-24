@echo off
title SERAIDI - INSTALLATION COMPLÈTE
color 0A
echo ========================================
echo    SERAIDI - INSTALLATION COMPLÈTE
echo ========================================
echo.

:: Vérifier Node.js
echo [1/8] Vérification de Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js n'est pas installé !
    echo Téléchargez-le sur: https://nodejs.org
    pause
    exit
)
echo ✅ Node.js trouvé

:: Vérifier MongoDB
echo [2/8] Vérification de MongoDB...
mongod --version >nul 2>&1
if errorlevel 1 (
    echo ⚠️ MongoDB non trouvé (installation optionnelle)
) else (
    echo ✅ MongoDB trouvé
)

:: Nettoyage
echo [3/8] Nettoyage des installations précédentes...
taskkill /F /IM node.exe 2>nul
cd /d C:\Users\WIN 10\SERAIDI
if exist node_modules rmdir /s /q node_modules
if exist server\node_modules rmdir /s /q server\node_modules
if exist app\node_modules rmdir /s /q app\node_modules

:: Création des dossiers
echo [4/8] Création de la structure...
mkdir server\config 2>nul
mkdir server\models 2>nul
mkdir server\routes 2>nul
mkdir server\middleware 2>nul
mkdir server\controllers 2>nul
mkdir server\uploads 2>nul
mkdir app\assets\images 2>nul

:: Fichier .env
echo [5/8] Configuration de l'environnement...
(
echo # SERAIDI Configuration
echo NODE_ENV=development
echo PORT=5000
echo APP_VERSION=2.0.0
echo CLIENT_URL=http://localhost:3000
echo MONGODB_URI=mongodb://localhost:27017/seraidi
echo JWT_SECRET=seraidi-super-secret-key-2024
echo JWT_EXPIRE=30d
) > server\.env

:: Installation des dépendances
echo [6/8] Installation des dépendances...
cd server
call npm init -y
call npm install express cors dotenv helmet morgan compression express-rate-limit mongoose jsonwebtoken bcryptjs express-validator multer nodemailer socket.io
call npm install --save-dev nodemon
cd ..

cd app
call npm init -y
call npm install
cd ..

:: Installation globale
echo [7/8] Installation des outils globaux...
call npm install -g nodemon pm2 concurrently

:: Création du fichier de démarrage
echo [8/8] Création des scripts de démarrage...

:: start.bat
(
echo @echo off
echo title SERAIDI
echo color 0A
echo echo ========================================
echo echo    SERAIDI - DÉMARRAGE
echo echo ========================================
echo echo.
echo echo [1/2] Démarrage du serveur MongoDB...
echo start "MongoDB" cmd /k "mongod --dbpath C:\data\db"
echo timeout /t 3 ^>nul
echo.
echo echo [2/2] Démarrage de l'application...
echo start "SERAIDI Backend" cmd /k "cd /d C:\Users\WIN 10\SERAIDI\server ^&^& node app.js"
echo timeout /t 3 ^>nul
echo start "SERAIDI Frontend" cmd /k "cd /d C:\Users\WIN 10\SERAIDI\app ^&^& npx live-server --port=3000 --open=index.html"
echo.
echo echo ✅ SERAIDI est lancé !
echo echo.
echo echo 📍 Backend : http://localhost:5000
echo echo 🌐 Frontend : http://localhost:3000
echo echo.
echo pause
) > start.bat

:: reset.bat
(
echo @echo off
echo title SERAIDI - RESET
echo echo ========================================
echo echo    SERAIDI - RÉINITIALISATION
echo echo ========================================
echo echo.
echo echo Arrêt des processus...
echo taskkill /F /IM node.exe 2^>nul
echo taskkill /F /IM mongod.exe 2^>nul
echo.
echo echo Nettoyage de la base de données...
echo cd /d C:\Users\WIN 10\SERAIDI
echo if exist data rmdir /s /q data
echo mkdir data\db
echo.
echo echo Réinitialisation terminée !
echo pause
) > reset.bat

echo.
echo ========================================
echo    ✅ INSTALLATION TERMINÉE !
echo ========================================
echo.
echo Commandes disponibles :
echo   start.bat    - Lancer SERAIDI
echo   reset.bat    - Réinitialiser
echo   npm run dev  - Mode développement
echo.
echo Prochaines étapes :
echo   1. Configurez MongoDB (si ce n'est pas déjà fait)
echo   2. Lancez start.bat
echo   3. Ouvrez http://localhost:3000
echo.
pause