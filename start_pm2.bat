@echo off
:: Esperar unos segundos para que el sistema cargue completamente (opcional)
timeout /t 5 /nobreak >nul

:: Iniciar PM2 (si no está ya en ejecución)
call pm2 resurrect

exit
