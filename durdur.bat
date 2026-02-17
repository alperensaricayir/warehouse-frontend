@echo off
echo Port 5173 uzerindeki islemler kapatiliyor (Vite Server)...
for /f "tokens=5" %%a in ('netstat -aon ^| find ":5173" ^| find "LISTENING"') do taskkill /f /pid %%a
echo Islem tamamlandi.
pause
