@echo off
cd /d "%~dp0"
echo Starting the site at http://localhost:8000  -  keep this window open, close it to stop.
start "" http://localhost:8000
py -m http.server 8000 2>nul || python -m http.server 8000
pause
