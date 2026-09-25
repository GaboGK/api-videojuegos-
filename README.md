# API Videojuegos

API REST desarrollada con Node.js y Express para gestionar información relacionada con videojuegos.

Este proyecto comenzó como un proyecto de aprendizaje para comprender los fundamentos del desarrollo backend y posteriormente evolucionó incorporando PostgreSQL, Docker, Docker Compose, Redis, JWT, validación de datos, transacciones y separación de responsabilidades.

El objetivo principal del proyecto es aplicar conceptos utilizados en el desarrollo de APIs backend reales.

## Tecnologías utilizadas

- Node.js
- Express 5
- PostgreSQL 17
- Redis 7
- Docker
- Docker Compose
- JSON Web Tokens (JWT)
- Zod
- bcrypt
- JavaScript (ES Modules)

## Arquitectura

El proyecto está organizado por responsabilidades:

- **Routes:** define las rutas disponibles y los middlewares que participan en cada petición.
- **Controllers:** recibe las peticiones HTTP y coordina la comunicación con la capa de servicios.
- **Services:** contiene la lógica de negocio y coordina las operaciones necesarias para cada caso de uso.
- **Models:** contiene las funciones encargadas de comunicarse con la base de datos PostgreSQL.
- **Schemas:** contiene los esquemas utilizados para validar los datos recibidos mediante Zod.
- **Middlewares:** contiene middleware de autenticación, autorización, validación y manejo global de errores.
- **Errors:** contiene errores personalizados de la aplicación.
- **Utils:** contiene funciones auxiliares reutilizables.
- **Config:** contiene la configuración de la aplicación y sus servicios externos.

La comunicación principal de la aplicación sigue una estructura similar a:

Request → Route → Middleware → Controller → Service → Model → PostgreSQL

## Base de datos

La aplicación utiliza PostgreSQL como sistema de gestión de base de datos.

Las principales tablas utilizadas son:

- `videojuegos`
- `desarrolladores`
- `generos`
- `plataformas`
- `videojuegos_plataformas`
- `usuarios`

La relación entre videojuegos y plataformas se realiza mediante la tabla intermedia `videojuegos_plataformas`.

La aplicación utiliza consultas parametrizadas para evitar insertar directamente los valores recibidos por el usuario dentro de las consultas SQL.

## Funcionalidades

### Videojuegos

- Crear videojuegos.
- Obtener videojuegos.
- Obtener un videojuego por ID.
- Actualizar videojuegos.
- Eliminar videojuegos.
- Asociar videojuegos con múltiples plataformas.
- Paginación.
- Ordenamiento.
- Filtros.
- Búsqueda.
- Obtención de información relacionada mediante JOINs.

### Otras entidades

La API también permite trabajar con:

- Desarrolladores.
- Géneros.
- Plataformas.
- Usuarios.

## Paginación

La consulta de videojuegos permite utilizar parámetros como:

```text
?page=1&limit=10

La API devuelve información como:

{
    "total": 32,
    "pagina": 1,
    "limite": 10,
    "totalPaginas": 4,
    "videojuegos": []
}

También se pueden aplicar condiciones de búsqueda, filtros y ordenamiento.

Autenticación

La autenticación utiliza JSON Web Tokens (JWT).

Cuando un usuario inicia sesión correctamente, se genera un token firmado utilizando una clave secreta almacenada en variables de entorno.

El token contiene información básica del usuario, como:

{
    "id": 1,
    "rol": "admin"
}

Las rutas protegidas utilizan un middleware que:

Obtiene el token desde el header Authorization.
Extrae el token enviado como Bearer Token.
Verifica su autenticidad mediante JWT.
Obtiene la información almacenada en el token.
Guarda dicha información en req.usuario.
Permite continuar con la petición.
Autorización por roles

La aplicación utiliza roles para controlar determinadas operaciones.

Actualmente existe un rol de administrador utilizado para proteger operaciones de modificación de información.

Ejemplo:

Authorization: Bearer <token>

El middleware de autorización consulta:

req.usuario.rol

y determina si el usuario tiene permiso para realizar la operación.

Contraseñas

Las contraseñas no se almacenan directamente en la base de datos.

Antes de crear un usuario, la contraseña es transformada mediante bcrypt:

const passwordHasheada = await bcrypt.hash(password, 10);

Durante el inicio de sesión se utiliza bcrypt.compare() para comparar la contraseña proporcionada con el hash almacenado.

## Validacion

La aplicación utiliza Zod para validar los datos recibidos.

La validación se realiza mediante middleware antes de que la petición llegue al controlador.

El proceso es:

Request
   ↓
Middleware de validación
   ↓
¿Datos válidos?
   ↓
Sí → continúa la petición
No → respuesta de error

Los datos validados pueden ser utilizados posteriormente por las capas de la aplicación.

Manejo de errores

La aplicación utiliza una clase personalizada:

ErrorApp

Los errores son propagados hasta un middleware global encargado de generar la respuesta HTTP correspondiente.

Los errores controlados pueden indicar un código HTTP específico, por ejemplo:

404 Not Found
401 Unauthorized
403 Forbidden

Los errores inesperados generan una respuesta:

500 Internal Server Error

## Transacciones

Las operaciones que realizan varias modificaciones relacionadas utilizan transacciones de PostgreSQL.

Para ejecutar correctamente una transacción se utiliza un mismo cliente de PostgreSQL:

pool
 ↓
cliente
 ↓
BEGIN
 ↓
operaciones
 ↓
COMMIT

Si alguna operación falla:

ROLLBACK

Esto permite que las operaciones relacionadas se comporten como una única unidad de trabajo.

Por ejemplo, al crear un videojuego:

Se crea el videojuego.
Se obtienen las plataformas asociadas.
Se crean las relaciones en videojuegos_plataformas.
Si todo funciona → COMMIT.
Si algo falla → ROLLBACK.
Redis

El proyecto utiliza Redis como sistema de cache.

Redis se ejecuta mediante Docker Compose y comparte una red interna con PostgreSQL y la API.

Los servicios se comunican mediante los nombres de los servicios definidos en docker-compose.yml.

Docker

La aplicación está contenerizada utilizando Docker.

El proyecto cuenta con un Dockerfile para crear la imagen de la API.

Además, Docker Compose permite levantar los servicios necesarios:

┌─────────────────────────────┐
│      red_videojuegos        │
│                             │
│  ┌───────────────┐          │
│  │      API      │          │
│  │    :1234      │          │
│  └───────┬───────┘          │
│          │                  │
│     ┌────┴─────┐            │
│     │          │            │
│  PostgreSQL   Redis         │
│    :5432      :6379         │
│                             │
└─────────────────────────────┘

Los servicios son:

api_videojuegos
postgres_db
redis_db

Para levantar todo el proyecto:

docker compose up -d

Para ver los contenedores:

docker compose ps

Para ver los logs:

docker compose logs

Para detener los servicios:

docker compose down
Variables de entorno

El proyecto utiliza un archivo .env para almacenar configuraciones que no deben escribirse directamente en el código.

Ejemplo:

PORT_API=1234

HOST_BD_POSTGRESQL=postgres_db
PORT_BD_POSTGRESQL=5432
USER_BD_POSTGRESQL=postgres
PASSWORD_BD_POSTGRESQL=tu_password
NAME_BD_POSTGRESQL=videojuegos

HOST_REDIS=redis_db
PORT_REDIS=6379

JWT_SECRET=tu_clave_secreta

Los valores anteriores son únicamente un ejemplo. No se deben subir credenciales reales al repositorio.

Instalación

Clonar el repositorio:

git clone <URL_DEL_REPOSITORIO>

Entrar al proyecto:

cd api_videojuegos_linux

Instalar las dependencias:

npm install

Configurar el archivo .env.

Después, levantar los servicios mediante Docker Compose:

docker compose up -d

La API estará disponible en:

http://localhost:1234

## Ejemplo

Una consulta de videojuegos con paginación:

GET http://localhost:1234/videojuegos?page=1&limit=10

Ejemplo de respuesta:

{
    "total": 32,
    "pagina": 1,
    "limite": 10,
    "totalPaginas": 4,
    "videojuegos": [
        {
            "id_videojuego": 4,
            "nombre_videojuego": "The Witcher 3",
            "precio_videojuego": 850,
            "anio_videojuego": 2015,
            "nombre_desarrollador": "Rockstar Games",
            "nombre_genero": "Acción",
            "plataformas": [
                "PC",
                "Xbox Series X"
            ]
        }
    ]
}

## Estructura del proyecto
api_videojuegos_linux/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── schemas/
│   ├── services/
│   └── utils/
│
├── pruebas/
│
├── .env
├── .gitignore
├── docker-compose.yml
├── Dockerfile
├── index.js
├── app.js
├── package.json
├── package-lock.json
└── README.md

El archivo .env y la carpeta node_modules no deben subirse al repositorio.

## Estado del proyecto

Proyecto funcional de aprendizaje de desarrollo backend.

Durante el desarrollo se aplicaron conceptos como:

Diseño de APIs REST.
Separación de responsabilidades.
Arquitectura por capas.
PostgreSQL.
Consultas SQL parametrizadas.
Relaciones entre tablas.
JOINs.
Paginación.
Filtros y ordenamiento.
Transacciones.
Manejo de errores.
Validación con Zod.
Autenticación mediante JWT.
Autorización mediante roles.
Hash de contraseñas con bcrypt.
Cache con Redis.
Docker.
Docker Compose.
Redes internas entre contenedores.
Variables de entorno.
Git y GitHub.

Este proyecto forma parte del proceso de aprendizaje en desarrollo backend con JavaScript y Node.js.