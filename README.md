# Sacramentify Expo - App Móvil

## 📱 Descripción
Aplicación móvil para la gestión de actas sacramentales de la Parroquia San Francisco de Asís. Permite visualizar, buscar y consultar registros de bautizos, matrimonios, confirmaciones y otros sacramentos.

## 🚀 Características Principales

### ✨ Pantalla de Login Mejorada
- **Diseño moderno y atractivo** con logo de la parroquia
- **Validaciones en tiempo real** para email y contraseña
- **Indicadores visuales** de estado (foco, error, carga)
- **Botón de mostrar/ocultar contraseña**
- **Animaciones suaves** y feedback visual
- **Responsive design** para diferentes tamaños de pantalla

### 📋 Pantalla de Actas Optimizada
- **Lista de actas con diseño moderno** usando tarjetas
- **Búsqueda avanzada** por nombre, libro, folio, sacramento
- **Modal de detalles** con información completa del acta
- **Pull-to-refresh** para actualizar datos
- **Estados de carga** con indicadores visuales
- **Header mejorado** con botón de logout integrado

### 🎨 Sistema de Estilos Separado
- **Estilos modulares** en archivos separados por pantalla
- **Tema global** con colores, tipografía y espaciado consistente
- **Componentes reutilizables** y fácil mantenimiento
- **Diseño responsive** adaptable a diferentes dispositivos

## 📁 Estructura del Proyecto

```
src/
├── screens/
│   ├── LoginScreen.js              # Pantalla de login mejorada
│   ├── LoginScreen.styles.js       # Estilos del login
│   ├── ActasScreen.js              # Pantalla de actas optimizada
│   └── ActasScreen.styles.js       # Estilos de las actas
├── services/
│   ├── api.js                      # Servicios de API
│   └── user.js                     # Servicios de usuario
└── styles/
    └── theme.js                    # Tema global y estilos comunes
```

## 🛠️ Instalación y Configuración

### Prerrequisitos
- Node.js >= 16
- Expo CLI instalado globalmente
- React Native development environment

### Pasos de instalación

1. **Clonar el repositorio**
   ```bash
   git clone [url-del-repositorio]
   cd sacramentify-expo
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar iconos (para dispositivos físicos)**
   ```bash
   # Para Android
   npx react-native link react-native-vector-icons
   
   # Para iOS, ejecutar después:
   cd ios && pod install
   ```

4. **Iniciar el proyecto**
   ```bash
   npm start
   # o
   expo start
   ```

## 🔧 Dependencias Principales

```json
{
  "@react-native-async-storage/async-storage": "^2.2.0",
  "@react-navigation/native": "^7.1.17",
  "@react-navigation/stack": "^7.4.7",
  "axios": "^1.11.0",
  "expo": "~53.0.20",
  "react": "19.0.0",
  "react-native": "0.79.5",
  "react-native-vector-icons": "^10.3.0",
  "react-native-safe-area-context": "5.4.0",
  "react-native-screens": "~4.11.1"
}
```

## 🎨 Guía de Estilos

### Colores del Tema
- **Primario**: `#007AFF` (Azul iOS)
- **Fondo**: `#f8f9fa` (Gris claro)
- **Superficie**: `#ffffff` (Blanco)
- **Texto primario**: `#1a1a1a` (Negro suave)
- **Texto secundario**: `#666666` (Gris medio)

### Tipografía
- **Títulos**: SF Pro Display / System (Bold)
- **Cuerpo**: SF Pro Text / System (Regular)
- **Tamaños**: 12px - 32px según jerarquía

### Espaciado
- **XS**: 4px
- **SM**: 8px
- **MD**: 16px (Base)
- **LG**: 24px
- **XL**: 32px

## 🔌 API Backend

### Endpoints utilizados
```
POST /api/mobile/login          # Autenticación
GET  /api/mobile/actas          # Lista de actas
GET  /api/mobile/actas/{id}     # Detalle de acta
GET  /api/mobile/actas/search   # Búsqueda de actas
```

### Configuración de API
La URL base se configura en `src/services/api.js`:
```javascript
const api = axios.create({
  baseURL: 'https://sacramentify-2.onrender.com/api',
});
```

## 📱 Uso de la Aplicación

### Login
1. Ingresa tu email y contraseña
2. La app valida los campos en tiempo real
3. Al hacer login exitoso, se guarda el token de autenticación
4. Redirección automática a la pantalla de actas

### Gestión de Actas
1. **Ver lista**: Visualiza todas las actas en formato de tarjetas
2. **Buscar**: Usa la barra de búsqueda para filtrar por cualquier campo
3. **Ver detalles**: Toca una tarjeta para abrir el modal con información completa
4. **Actualizar**: Desliza hacia abajo para refrescar los datos
5. **Cerrar sesión**: Usa el botón "Salir" en el header

## 🔄 Mejoras Implementadas

### En LoginScreen:
- ✅ Diseño visual completamente renovado
- ✅ Validaciones de formulario en tiempo real
- ✅ Estados de carga y error mejorados
- ✅ Animaciones y transiciones suaves
- ✅ Estilos separados en archivo independiente

### En ActasScreen:
- ✅ Interfaz modernizada con mejor UX
- ✅ Búsqueda más eficiente y visual
- ✅ Modal de detalles rediseñado
- ✅ Header integrado con logout
- ✅ Mejor manejo de estados vacíos y errores

### Sistema general:
- ✅ Código más limpio y mantenible
- ✅ Estilos modulares y reutilizables
- ✅ Tema consistente en toda la app
- ✅ Mejor performance y optimización

## 🚨 Notas Importantes

1. **React Native Vector Icons**: Después de instalar, es necesario realizar el linking para que los iconos aparezcan correctamente en dispositivos físicos.

2. **Tema responsivo**: Los estilos se adaptan automáticamente a pantallas pequeñas (< 350px de ancho).

3. **Estado de la aplicación**: La app mantiene el estado de autenticación usando AsyncStorage para persistencia.

4. **Manejo de errores**: Implementado manejo robusto de errores de red y validaciones de formulario.

## 🔮 Próximas Mejoras Sugeridas

- [ ] Implementar modo oscuro
- [ ] Agregar filtros avanzados por tipo de sacramento
- [ ] Implementar caché offline para las actas
- [ ] Agregar animaciones entre pantallas
- [ ] Implementar notificaciones push
- [ ] Agregar exportación de actas en PDF

## 👨‍💻 Soporte

Para soporte técnico o reportar issues, contacta al equipo de desarrollo de la parroquia.

---

**Versión**: 1.0.0  
**Última actualización**: Agosto 2025  
**Desarrollado para**: Parroquia San Francisco de Asís
