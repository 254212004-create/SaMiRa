@echo off
title SaMiRa PC Uygulamasi
cd /d "%~dp0"
echo SaMiRa masaustu uygulamasi baslatiliyor...
start "SaMiRa Server" /min node server.js
timeout /t 2 /nobreak >nul
if exist "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" (
  start "" "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --app=http://localhost:3000
) else if exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
  start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" --app=http://localhost:3000
) else (
  start "" http://localhost:3000
)
