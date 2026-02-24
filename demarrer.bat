@echo off
start cmd /k "cd /d C:\Users\WIN 10\SERAIDI\server && node app.js"
timeout /t 3
start cmd /k "cd /d C:\Users\WIN 10\SERAIDI\app && npx live-server --port=3000"
start http://localhost:3000