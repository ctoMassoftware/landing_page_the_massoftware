# 🚀 MASSOFTWARE LANDING PAGE - PUBLICATION SCRIPT FOR WINDOWS POWERSHELL

Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║     🚀 PUBLICANDO MASSOFTWARE LANDING PAGE EN PRODUCCIÓN     ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Verify git repository
if (-not (Test-Path ".git")) {
    Write-Host "❌ Error: Este no es un repositorio git" -ForegroundColor Red
    Write-Host ""
    Write-Host "Navega a la carpeta del proyecto:" -ForegroundColor Yellow
    Write-Host 'cd C:\Users\CyberScuba\Documents\Trabajo\massoftware.co\landing_page_the_massoftware'
    Read-Host "Presiona Enter para salir"
    exit 1
}

Write-Host "✅ Repositorio git detectado" -ForegroundColor Green
Write-Host ""

# Check current branch
$branch = git rev-parse --abbrev-ref HEAD

if ($branch -ne "main") {
    Write-Host "❌ Error: No estás en la rama 'main'" -ForegroundColor Red
    Write-Host "   Rama actual: $branch" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Cambia a main:" -ForegroundColor Yellow
    Write-Host "  git checkout main"
    Read-Host "Presiona Enter para salir"
    exit 1
}

Write-Host "✅ Rama: main" -ForegroundColor Green
Write-Host ""

# Show commits to be pushed
Write-Host "📋 Commits listos para publicar:" -ForegroundColor Cyan
$commits = @(git log --oneline origin/main..HEAD 2>$null)
if ($commits.Count -gt 0) {
    Write-Host "   $($commits.Count) commits nuevos" -ForegroundColor Green
    $commits | ForEach-Object { Write-Host "   $_" -ForegroundColor Gray }
} else {
    Write-Host "   No hay commits nuevos" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host ""

# Perform git push
Write-Host "📤 Publicando en GitHub..." -ForegroundColor Cyan
Write-Host ""

git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ Push a GitHub completado exitosamente" -ForegroundColor Green
    Write-Host ""
} else {
    Write-Host ""
    Write-Host "❌ Error al hacer push a GitHub" -ForegroundColor Red
    Write-Host ""
    Write-Host "Posibles soluciones:" -ForegroundColor Yellow
    Write-Host "  1. Verifica que tengas acceso al repositorio" -ForegroundColor Gray
    Write-Host "  2. Configura SSH keys o Personal Access Token" -ForegroundColor Gray
    Write-Host "  3. Revisa tu conexión a internet" -ForegroundColor Gray
    Write-Host ""
    Read-Host "Presiona Enter para salir"
    exit 1
}

Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host ""
Write-Host "✅ PUBLICACIÓN EN GITHUB COMPLETADA" -ForegroundColor Green
Write-Host ""
Write-Host "🔄 Netlify desplegará automáticamente..." -ForegroundColor Cyan
Write-Host ""
Write-Host "📊 Timeline:" -ForegroundColor Cyan
Write-Host "   T+0-2min:  GitHub recibe commits" -ForegroundColor Gray
Write-Host "   T+2-3min:  Netlify inicia build" -ForegroundColor Gray
Write-Host "   T+3-5min:  Build compila" -ForegroundColor Gray
Write-Host "   T+5-7min:  Deploy a production" -ForegroundColor Gray
Write-Host ""
Write-Host "🌐 Monitorear en:" -ForegroundColor Cyan
Write-Host "   GitHub: https://github.com/ctoMassoftware/landing_page_the_massoftware" -ForegroundColor Blue
Write-Host "   Netlify: https://app.netlify.com/sites/massoftware/deploys" -ForegroundColor Blue
Write-Host "   Sitio:   https://massoftware.co" -ForegroundColor Blue
Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║              ✅ PUBLICACIÓN COMPLETADA                      ║" -ForegroundColor Green
Write-Host "║          En 3-5 minutos estará disponible en:               ║" -ForegroundColor Green
Write-Host "║              https://massoftware.co                         ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Green
Write-Host ""

Read-Host "Presiona Enter para salir"
