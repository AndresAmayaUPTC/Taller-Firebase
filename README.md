# App de Notas Personales

Aplicación de notas personales construida con React, Tailwind CSS y Firebase.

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
