@echo off
title AI Guardian Mesh Launcher

echo ====================================================================
echo             LAUNCHING AI GUARDIAN MESH COMMAND CONSOLE
echo ====================================================================
echo.

:: Get the directory where the batch file is located
set "ROOT_DIR=%~dp0"

echo [1/3] Launching FastAPI Backend (Port 8000)...
start "AI Guardian Mesh - Backend API" cmd /k "cd /d %ROOT_DIR% && call venv\Scripts\activate.bat && python -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000"

echo [2/3] Launching Next.js Frontend Console (Port 3000)...
start "AI Guardian Mesh - Frontend UI" cmd /k "cd /d %ROOT_DIR%frontend && npm run dev"

echo [3/3] Opening Secure Web Portal...
timeout /t 5 >nul
start http://localhost:3000

echo.
echo ====================================================================
echo  System operational. Keep the spawned terminals open to run.
echo  Close those spawned terminal windows to stop the servers.
echo ====================================================================
echo.
pause
