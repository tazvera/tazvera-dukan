@echo off
cd /d "%~dp0"
start "Tazvera Dukaan" /min python serve.py
timeout /t 2 >nul
start chrome --user-data-dir="%LOCALAPPDATA%\TazveraDukaan" --kiosk-printing http://127.0.0.1:8800/dukaan/ http://127.0.0.1:8800/dukaan/grahak/
