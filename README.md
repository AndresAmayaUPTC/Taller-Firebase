# Firebase Notes App - CRUD con Autenticación

![Firebase](https://img.shields.io/badge/Firebase-039BE5?style=for-the-badge&logo=Firebase&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)

Una aplicación web moderna para gestionar notas con autenticación de Google y operaciones CRUD completas.

## Autores

**Andrés Felipe Amaya**  
**Andrés Felipe Puentes**  
**Juliana Rincón**  
**Sebastián Vega**  

Universidad Pedagógica y Tecnológica de Colombia

---

## Características

- **Autenticación con Google** mediante Firebase Auth
- **CRUD completo** de notas (Crear, Leer, Actualizar, Eliminar)
- **Interfaz responsive** y moderna
- **Tiempo real** con Firestore
- **Reglas de seguridad** robustas
- **Datos persistentes** en la nube

---

## Requisitos Previos

- Node.js (v14 o superior)
- Cuenta de Google
- Cuenta de Firebase

---

## Instalación y Configuración

### 1. Clonar el Repositorio

```bash
git clone https://github.com/AndresAmayaUPTC/Taller-Firebase.git
cd Taller-Firebase
```

### 2. Instalar Dependencias

```bash
npm install
```

## 3. Ejecución del Proyecto

### Modo Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

### Compilar para Producción

```bash
npm run build
```

## Alternativa 
### Para evitar la instalación y configuración local, la aplicación está desplegada en:

**https://courageous-kleicha-4b3706.netlify.app/**

## Uso de la Aplicación

### 1. Autenticación con Google

1. **Abre la aplicación** en tu navegador
![Login Screen](./resources/image-1.png)
2. **Haz clic en "Login with Google"**
3. **Autoriza** la aplicación con tu cuenta de Google
![Login Screen](./resources/image-2.png)

4. **¡Estás dentro!** 
![Login Screen](./resources/image-3a.png)

5. **El usuario se registró correctamente en la base de datos** 
![Login Screen](./resources/image-4.jpg)

### 2. Crear una Nota

![Login Screen](./resources/image-3.png)

1. **Haz clic** en el botón "+ Nueva Nota"
2. **Completa** el título y contenido
3. **Guarda** la nota

### 3. Gestionar Notas

![Login Screen](./resources/image-5.png)

### Editar

- Haz clic en una nota y modifica el contenido y dale en el botón de actualizar nota
![Login Screen](./resources/image-6.png)

- Nota actualizada con éxito
![Login Screen](./resources/image-7.png)

- Nota actualizada con éxito en la base de datos
![Login Screen](./resources/image-8.jpg)

### Eliminar 

- Para eliminar una nota dale click a la nota y presiona el botón eliminar
![Login Screen](./resources/image-9.png)

- Nota eliminada con éxito
![Login Screen](./resources/image-10.png)

- Nota eliminada con éxito en la base de datos
![Login Screen](./resources/image-11.jpg)

---

## Pruebas de Funcionalidad

### Prueba 1: Autenticación Google 

1. **Cierra sesión** si estás logeado
2. **Inicia sesión con usuario diferente**

![Login Screen](./resources/image-12.png)

3. **Confirma** que se ve el correo del usuario logeado junto con notas específicas de este usuario

![Login Screen](./resources/image-13.png)

### Prueba Seguridad 

1. Las reglas de Firestore garantizan que cada usuario solo pueda acceder a sus propias notas:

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

2. Para verificar las reglas de seguridad aplicadas en Firestore, ingresa al archivo firestore.rules

---

## Estructura del Proyecto

```
Taller-Firebase/
├── node_modules/          # Dependencias del proyecto
├── public/               # Archivos públicos estáticos
├── resources/            # Recursos adicionales
├── src/                  # Código fuente de la aplicación
│   └── ...               # Otros archivos fuente
├── firestore.rules       # Reglas de seguridad de Firestore
├── package.json          # Configuración de dependencias y scripts
├── package-lock.json     # Versiones exactas de dependencias
├── postcss.config.js     # Configuración de PostCSS
├── tailwind.config.js    # Configuración de Tailwind CSS
└── README.md             # Documentación del proyecto
```

## Tecnologías Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Framework**: React.js
- **Estilos**: Tailwind CSS
- **Backend as a Service**: Firebase
- **Autenticación**: Firebase Auth with Google
- **Base de datos**: Cloud Firestore
- **Deploy**: Netlify

---

[![Repositorio GitHub](https://img.shields.io/badge/GitHub-Repositorio-181717?style=for-the-badge&logo=github)](https://github.com/AndresAmayaUPTC/Taller-Firebase)

---

*Este README fue generado para proporcionar una guía completa de instalación y configuración.*