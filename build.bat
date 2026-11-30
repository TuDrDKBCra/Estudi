@echo off
echo [Estudi] Compilando TypeScript y generando paquete de produccion...
call npx esbuild src/main.tsx --bundle --outfile=dist/bundle.js --format=esm --external:react --external:react-dom --external:react-dom/client --external:lucide-react
if %ERRORLEVEL% equ 0 (
  echo [Estudi] Compilacion exitosa en dist/bundle.js
) else (
  echo [Estudi] Error en la compilacion.
)
pause
