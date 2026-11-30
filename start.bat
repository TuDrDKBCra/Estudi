@echo off
cd /d "%~dp0"
echo ========================================================
echo       Iniciando Estudi - Asistente & Repaso Clinico
echo ========================================================
echo Abriendo servidor local en http://localhost:3005 ...
echo Puedes acceder desde esta PC o desde tu movil en la misma red Wi-Fi.
start http://localhost:3005
python -m http.server 3005
pause
