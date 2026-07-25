@echo off
REM 🚀 MASSOFTWARE LANDING PAGE - PUBLICATION SCRIPT FOR WINDOWS
REM This script publishes the project to GitHub and triggers Netlify deployment

color 0A
cls

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║     🚀 PUBLICANDO MASSOFTWARE LANDING PAGE EN PRODUCCIÓN     ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Get current directory
setlocal enabledelayedexpansion

REM Verify we're in the right directory
if not exist ".git" (
    echo ❌ Error: Este no es un repositorio git
    echo.
    echo Navega a la carpeta del proyecto y ejecuta de nuevo:
    echo cd C:\Users\CyberScuba\Documents\Trabajo\massoftware.co\landing_page_the_massoftware
    pause
    exit /b 1
)

echo ✅ Repositorio git detectado
echo.

REM Check current branch
for /f "tokens=*" %%A in ('git rev-parse --abbrev-ref HEAD') do set BRANCH=%%A

if not "%BRANCH%"=="main" (
    echo ❌ Error: No estás en la rama 'main'
    echo    Rama actual: %BRANCH%
    echo.
    echo Cambia a main:
    echo   git checkout main
    pause
    exit /b 1
)

echo ✅ Rama: main
echo.

REM Show commits to be pushed
echo 📋 Commits listos para publicar:
git log --oneline origin/main..HEAD 2>nul | find /c /v "" >nul
set /a COMMIT_COUNT=0
for /f %%A in ('git log --oneline origin/main..HEAD 2^>nul ^| find /c /v ""') do set COMMIT_COUNT=%%A

if %COMMIT_COUNT% GTR 0 (
    echo    %COMMIT_COUNT% commits nuevos
    git log --oneline -n %COMMIT_COUNT% 2>nul
) else (
    echo    No hay commits nuevos
)

echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.

REM Perform git push
echo 📤 Publicando en GitHub...
echo.

git push -u origin main

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ✅ Push a GitHub completado exitosamente
    echo.
) else (
    echo.
    echo ❌ Error al hacer push a GitHub
    echo.
    echo Posibles soluciones:
    echo   1. Verifica que tengas acceso al repositorio
    echo   2. Configura SSH keys o Personal Access Token
    echo   3. Revisa tu conexión a internet
    echo.
    pause
    exit /b 1
)

echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo ✅ PUBLICACIÓN EN GITHUB COMPLETADA
echo.
echo 🔄 Netlify desplegará automáticamente...
echo.
echo 📊 Timeline:
echo    T+0-2min:  GitHub recibe commits
echo    T+2-3min:  Netlify inicia build
echo    T+3-5min:  Build compila
echo    T+5-7min:  Deploy a production
echo.
echo 🌐 Monitorear en:
echo    GitHub: https://github.com/ctoMassoftware/landing_page_the_massoftware
echo    Netlify: https://app.netlify.com/sites/massoftware/deploys
echo    Sitio:   https://massoftware.co
echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║              ✅ PUBLICACIÓN COMPLETADA                      ║
echo ║          En 3-5 minutos estará disponible en:               ║
echo ║              https://massoftware.co                         ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

pause
