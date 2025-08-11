#!/bin/bash

# Script para testear las mejoras de la aplicación Sacramentify

echo "🚀 Iniciando tests de las mejoras de Sacramentify..."

# Verificar que Node.js esté instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado. Por favor instálalo primero."
    exit 1
fi

# Verificar que npm esté instalado
if ! command -v npm &> /dev/null; then
    echo "❌ npm no está instalado. Por favor instálalo primero."
    exit 1
fi

echo "✅ Node.js y npm están disponibles"

# Instalar dependencias si no existen
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependencias..."
    npm install
else
    echo "✅ Dependencias ya instaladas"
fi

# Verificar que expo esté instalado
if ! command -v expo &> /dev/null; then
    echo "📱 Instalando Expo CLI globalmente..."
    npm install -g @expo/cli
fi

echo "✅ Expo CLI disponible"

# Verificar archivos de estilos
if [ -f "src/screens/LoginScreen.styles.js" ]; then
    echo "✅ Estilos de LoginScreen encontrados"
else
    echo "❌ Falta archivo de estilos de LoginScreen"
fi

if [ -f "src/screens/ActasScreen.styles.js" ]; then
    echo "✅ Estilos de ActasScreen encontrados"
else
    echo "❌ Falta archivo de estilos de ActasScreen"
fi

if [ -f "src/styles/theme.js" ]; then
    echo "✅ Tema global encontrado"
else
    echo "❌ Falta archivo de tema global"
fi

# Verificar estructura de carpetas
echo "📁 Verificando estructura de carpetas..."
directories=("src/screens" "src/services" "src/styles" "assets")

for dir in "${directories[@]}"; do
    if [ -d "$dir" ]; then
        echo "✅ $dir existe"
    else
        echo "❌ $dir no existe"
    fi
done

echo ""
echo "🎉 Verificación completa!"
echo ""
echo "Para iniciar la aplicación ejecuta:"
echo "  npm start"
echo "  o"
echo "  expo start"
echo ""
echo "📱 Escanea el código QR con Expo Go en tu dispositivo móvil"
echo ""
echo "🔧 Mejoras implementadas:"
echo "   • LoginScreen con diseño moderno y validaciones"
echo "   • ActasScreen con búsqueda mejorada y modal de detalles"
echo "   • Sistema de estilos separado y tema global"
echo "   • Iconos Material Design integrados"
echo "   • Responsive design para diferentes pantallas"
