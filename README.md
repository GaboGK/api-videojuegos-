# API Videojuegos 
 
API REST desarrollada con Node.js y Express para gestionar información relacionada con videojuegos. 
 
Este proyecto fue desarrollado como proyecto de aprendizaje con el objetivo de comprender cómo estructurar una API aplicando separación de responsabilidades, validación de datos, autenticación, autorización, manejo de errores y operaciones con una base de datos. 
 
## Tecnologías utilizadas 
 
- Node.js 
- Express 5 
- SQLite 
- JSON Web Tokens (JWT) 
- JavaScript (ES Modules) 
 
## Arquitectura 
 
El proyecto está organizado por responsabilidades: 
 
- **Routes:** define las rutas disponibles y los middlewares que participan en cada petición. 
- **Controllers:** recibe las peticiones HTTP y coordina la comunicación con la capa de servicios. 
- **Services:** contiene la lógica de negocio y coordina las operaciones necesarias para cada caso de uso. 
- **BD:** contiene las funciones encargadas de comunicarse directamente con SQLite. 
- **Validators:** valida los datos recibidos antes de realizar operaciones. 
- **Middlewares:** contiene middleware de autenticación, autorización y manejo global de errores. 
- **Errors:** contiene errores personalizados de la aplicación. 
- **Utils:** contiene funciones auxiliares reutilizables. 
 
## Funcionalidades 
 
### Videojuegos 
 
- Crear videojuegos. 
- Obtener todos los videojuegos. 
- Obtener un videojuego por ID. 
- Actualizar videojuegos. 
- Eliminar videojuegos. 
- Asociar videojuegos con múltiples plataformas. 
- Paginación para la consulta de videojuegos. 
 
### Otras entidades 
 
La API también permite gestionar: 
 
- Desarrolladores. 
- Géneros. 
- Plataformas. 
- Usuarios. 
 
## Autenticación y autorización 
 
Las operaciones que modifican información requieren autenticación mediante JWT. 
 
Las operaciones protegidas utilizan un middleware de autenticación que: 
 
1. Obtiene el token enviado mediante `Authorization`. 
2. Verifica su autenticidad mediante JWT. 
3. Guarda la información del usuario en `req.usuario`. 
4. Permite continuar con la petición mediante `next()`. 
 
Posteriormente, el middleware de autorización verifica el rol del usuario para determinar si tiene permiso para realizar determinadas operaciones. 
 
## Validación 
 
Los datos recibidos por la API son validados antes de llegar a las funciones encargadas de realizar las operaciones directamente en la base de datos. 
 
Esto permite mantener separadas las responsabilidades entre validación, lógica de negocio y acceso a datos. 
 
## Manejo de errores 
 
La aplicación utiliza una clase de error personalizada llamada `ErrorApp`. 
 
Los errores son propagados hasta un middleware global encargado de generar una respuesta HTTP adecuada para el cliente. 
 
Los errores inesperados se registran en la consola y generan una respuesta `500 Internal Server Error`. 
 
## Transacciones 
 
Las operaciones que requieren múltiples modificaciones relacionadas con la base de datos utilizan transacciones. 
 
Esto permite que varias operaciones se comporten como una sola unidad de trabajo: si una operación falla, los cambios realizados durante la transacción pueden revertirse. 
 
## Instalación 
 
Clona el repositorio: 
 
```bash 
git clone <URL_DEL_REPOSITORIO>
```

Instala las dependencias:

```bash
npm install
```

Crea un archivo `.env` en la raíz del proyecto y configura las variables de entorno necesarias.

Ejemplo:

```ini
PORT=1234
JWT_SECRET=tu_clave_secreta
```

Inicia el servidor:

```bash
node index.js
```

## Estructura del proyecto

```text
api-videojuegos/
├── bd/
├── controllers/
├── errors/
├── middlewares/
├── pruebas/
├── routes/
├── services/
├── utils/
├── validators/
├── .env
├── .gitignore
├── index.js
├── package.json
└── package-lock.json
```

> ⚠️ El archivo `.env` y la carpeta `node_modules` no deben subirse al repositorio.

## Estado del proyecto

Primera versión funcional de la API.
El proyecto continuará evolucionando como parte de mi aprendizaje en desarrollo backend.