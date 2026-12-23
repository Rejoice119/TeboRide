@echo off
cd /d "%~dp0"
if not exist "venv\Scripts\activate.bat" (
    echo Virtual environment not found. Please run setup first.
    pause
    exit /b 1
)
call "venv\Scripts\activate.bat"
echo Starting TeboRide DeepFace Service on http://localhost:8001 ...
uvicorn main:app --host 0.0.0.0 --port 8001
