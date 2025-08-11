@echo off
echo 🚀 Iniciando tests de las mejoras de Sacramentify...

REM Verificar que Node.js esté instalado
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js no está instalado. Por favor instálalo primero.
    pause
    exit /b 1
)

REM Verificar que npm esté instalado
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm no está instalado. Por favor instálalo primero.
    pause
    exit /b 1
)

echo ✅ Node.js y npm están disponibles

REM Verificar si node_modules existe
if not exist "node_modules" (
    echo 📦 Instalando dependencias...
    npm install
) else (
    echo ✅ Dependencias ya instaladas
)

REM Verificar archivos de estilos
if exist "src\screens\LoginScreen.styles.js" (
    echo ✅ Estilos de LoginScreen encontrados
) else (
    echo ❌ Falta archivo de estilos de LoginScreen
)

if exist "src\screens\ActasScreen.styles.js" (
    echo ✅ Estilos de ActasScreen encontrados
) else (
    echo ❌ Falta archivo de estilos de ActasScreen
)

if exist "src\styles\theme.js" (
    echo ✅ Tema global encontrado
) else (
    echo ❌ Falta archivo de tema global
)

REM Verificar estructura de carpetas
echo 📁 Verificando estructura de carpetas...

if exist "src\screens" (
    echo ✅ src\screens existe
) else (
    echo ❌ src\screens no existe
)

if exist "src\services" (
    echo ✅ src\services existe
) else (
    echo ❌ src\services no existe
)

if exist "src\styles" (
    echo ✅ src\styles existe
) else (
    echo ❌ src\styles no existe
)

if exist "assets" (
    echo ✅ assets existe
) else (
    echo ❌ assets no existe
)

echo.
echo 🎉 Verificación completa!
echo.
echo Para iniciar la aplicación ejecuta:
echo   npm start
echo   o
echo   npx expo start
echo.
echo 📱 Escanea el código QR con Expo Go en tu dispositivo móvil
echo.
echo 🔧 Mejoras implementadas:
echo    • LoginScreen con diseño moderno y validaciones
echo    • ActasScreen con búsqueda mejorada y modal de detalles
echo    • Sistema de estilos separado y tema global
echo    • Iconos Material Design integrados
echo    • Responsive design para diferentes pantallas
echo.
pause
