# App de Notas Personales

Una aplicación de notas personales construida con React, Tailwind CSS y Firebase.

## Características

- ✅ Autenticación con Firebase (email/contraseña y Google)
- ✅ CRUD completo de notas (crear, leer, actualizar, eliminar)
- ✅ Cada usuario solo puede ver sus propias notas
- ✅ Interfaz moderna con modo oscuro y paleta de colores Firebase
- ✅ Diseño responsive y elegante
- ✅ Vista de dos paneles: lista de notas y editor/visualizador
- ✅ Experiencia de usuario mejorada con animaciones y transiciones
- ✅ Formularios modales para crear/editar notas
- ✅ Vista detallada de notas con formato mejorado

## Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Configura las reglas de seguridad en Firebase Firestore usando el archivo `firestore.rules`

3. Inicia la aplicación:
```bash
npm start
```

## Estructura del proyecto

```
src/
├── components/
│   ├── Login.jsx          # Componente de autenticación
│   └── NotesApp.jsx       # Aplicación principal de notas
├── firebase.js            # Configuración de Firebase
├── App.js                 # Componente principal
├── index.js              # Punto de entrada
└── index.css             # Estilos de Tailwind
```

## Reglas de seguridad

Las reglas de Firestore garantizan que cada usuario solo pueda acceder a sus propias notas:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /notas/{noteId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

## Funcionalidades

### Autenticación
- Registro e inicio de sesión con email y contraseña
- Inicio de sesión con Google
- Gestión automática del estado de autenticación

### Gestión de notas
- Crear nuevas notas con título y contenido
- Ver todas las notas del usuario ordenadas por fecha
- Editar notas existentes
- Eliminar notas con confirmación
- Fechas de creación y última modificación

### Seguridad
- Cada usuario solo puede ver y modificar sus propias notas
- Validación en el frontend y backend
- Reglas de seguridad estrictas en Firestore
## Mejor
as de diseño implementadas

### Modo oscuro con paleta Firebase
- Fondo principal: `bg-gray-900`
- Paneles: `bg-gray-800` con bordes `border-gray-700`
- Colores de acento: gradiente naranja-amarillo (`from-orange-500 to-yellow-500`)
- Texto: blanco y grises para buena legibilidad

### Experiencia de usuario mejorada
- **Vista de dos paneles**: Lista de notas a la izquierda, contenido a la derecha
- **Formularios modales**: Se muestran solo cuando se necesitan
- **Vista detallada**: Visualización completa de notas seleccionadas
- **Animaciones suaves**: Transiciones y efectos hover
- **Estados visuales**: Indicadores de carga y selección

### Componentes visuales
- **Iconos**: Emojis integrados para mejor UX
- **Gradientes**: Colores Firebase en botones principales
- **Sombras**: Efectos de profundidad con `shadow-xl`
- **Scrollbar personalizado**: Estilo coherente con el tema oscuro