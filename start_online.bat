@echo off
cd /d "%~dp0"
echo ========================================================
echo       Estudi - Acceso Remoto Seguro (PC y Movil)
echo ========================================================
echo 1. Iniciando servidor local en el puerto 3005...
start /b python -m http.server 3005
timeout /t 2 >nul
echo 2. Abriendo tunel seguro con Cloudflare...
echo Copia el enlace 'https://....trycloudflare.com' que aparezca a continuacion
echo y abrelo directamente en tu celular:
echo --------------------------------------------------------
cloudflared tunnel --url http://localhost:3005
pause
