#!/bin/bash
echo "========================================"
echo "    SERAIDI - DÉMARRAGE"
echo "========================================"
echo ""

echo "[1/2] Démarrage du backend..."
start cmd //c "cd /d C:\Users\WIN 10\SERAIDI\server && node app.js"
sleep 3

echo "[2/2] Démarrage du frontend..."
start cmd //c "cd /d C:\Users\WIN 10\SERAIDI\app && npx live-server --port=3000 --open=index.html"

echo ""
echo "✅ Backend: http://localhost:5000"
echo "✅ Frontend: http://localhost:3000"
echo ""
echo "Les deux fenêtres sont ouvertes !"
echo ""
