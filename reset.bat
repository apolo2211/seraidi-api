@echo off
title SERAIDI - RESET
echo ========================================
echo    SERAIDI - RÉINITIALISATION
echo ========================================
echo.
echo Arrêt des processus...
taskkill /F /IM node.exe 2>nul
taskkill /F /IM mongod.exe 2>nul

echo Nettoyage de la base de données...
cd /d C:\Users\WIN 10\SERAIDI
if exist data rmdir /s /q data
mkdir data\db

echo Réinitialisation terminée !
pause
