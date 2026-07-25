#!/bin/bash

# 🚀 MASSOFTWARE LANDING PAGE - PRODUCTION DEPLOYMENT SCRIPT
# Este script publica la aplicación en GitHub y Netlify automáticamente

set -e

echo "╔════════════════════════════════════════════════════════════╗"
echo "║     🚀 PUBLICANDO EN PRODUCCIÓN - MASSOFTWARE              ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Verificar que estamos en la rama main
CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)
if [ "$CURRENT_BRANCH" != "main" ]; then
    echo "❌ Error: Debes estar en la rama 'main'"
    echo "   Actual: $CURRENT_BRANCH"
    exit 1
fi

echo "✅ Rama: main"
echo ""

# Verificar que no hay cambios sin commitear
if ! git diff-index --quiet HEAD --; then
    echo "⚠️  Hay cambios sin commitear:"
    git status --short
    echo ""
    read -p "¿Continuar de todas formas? (s/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Ss]$ ]]; then
        exit 1
    fi
fi

echo "📋 Commits a publicar:"
COMMITS=$(git log --oneline origin/main..HEAD 2>/dev/null | wc -l)
if [ "$COMMITS" -gt 0 ]; then
    echo "   $COMMITS commits listos para publicar"
    git log --oneline -n $COMMITS
else
    echo "   No hay commits nuevos"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Hacer push a GitHub
echo ""
echo "📤 [1/2] Publicando en GitHub..."
echo ""

if git push -u origin main; then
    echo ""
    echo "✅ Push a GitHub completado"
else
    echo ""
    echo "❌ Error al hacer push a GitHub"
    echo "   Asegúrate de que:"
    echo "   - Tienes acceso a: github.com/ctoMassoftware/landing_page_the_massoftware"
    echo "   - Tus credenciales de GitHub están configuradas"
    echo "   - SSH keys están agregadas (o usa personal access token con HTTPS)"
    exit 1
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "✅ [2/2] Netlify desplegará automáticamente..."
echo ""
echo "🌐 Status de despliegue:"
echo "   URL: https://app.netlify.com/sites/massoftware"
echo "   Tiempo estimado: 3-5 minutos"
echo ""

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "✅ PUBLICACIÓN COMPLETADA"
echo ""
echo "📊 Lo que sucede ahora:"
echo "   1. GitHub recibe los 8 commits"
echo "   2. Netlify detecta cambios automáticamente"
echo "   3. Netlify ejecuta: npm run build"
echo "   4. Publicación en: https://massoftware.co"
echo ""
echo "📍 Monitorear despliegue en:"
echo "   https://app.netlify.com/sites/massoftware/deploys"
echo ""
echo "╚════════════════════════════════════════════════════════════╝"
