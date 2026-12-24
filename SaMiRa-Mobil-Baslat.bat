@echo off
title SaMiRa Mobil + PC Sunucu (Ayni Wi-Fi)
cd /d "%~dp0"
echo SaMiRa mobil ag modunda baslatiliyor...
echo Asagidaki http://192.168.x.x:3000 adresini telefonundaki tarayiciya yazabilirsin.
echo (Telefon ve bilgisayar ayni Wi-Fi aginda olmalidir.)
echo.
node server.js --lan --open
pause
