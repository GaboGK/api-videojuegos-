# API Videojuegos

API REST desarrollada con **Node.js** y **Express** para gestionar
información relacionada con videojuegos.

Este proyecto comenzó como un proyecto de aprendizaje para comprender
los fundamentos del desarrollo backend y posteriormente evolucionó
incorporando **PostgreSQL, Docker, Docker Compose, Redis, JWT, Zod,
bcrypt, transacciones y separación de responsabilidades**.

El objetivo principal es aplicar conceptos utilizados en el desarrollo
de APIs backend reales.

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

- **Routes:** define las rutas disponibles y los middlewares que
    participan en cada petición.
- **Controllers:** recibe las peticiones HTTP y coordina la
    comunicación con la capa de servicios.
- **Services:** contiene la lógica de negocio y coordina las
    operaciones necesarias para cada caso de uso.
- **Models:** contiene las funciones encargadas de comunicarse
    directamente con PostgreSQL.
- **Schemas:** contiene los esquemas utilizados para validar los datos
    recibidos mediante Zod.
- **Middlewares:** contiene middleware de autenticación, autorización,
    validación y manejo global de errores.
- **Errors:** contiene errores personalizados de la aplicación.
- **Utils:** contiene funciones auxiliares reutilizables.
- **Config:** contiene la configuración de la aplicación y de
    servicios externos.

La comunicación principal de la aplicación sigue una estructura similar
a:

``` text
Request
   ↓
Route
   ↓
Middleware
   ↓
Controller
   ↓
Service
   ↓
Model
   ↓
PostgreSQL
```

## Base de datos

La aplicación utiliza **PostgreSQL 17** como sistema de gestión de base
de datos.

Las principales tablas utilizadas son:

- `videojuegos`
- `desarrolladores`
- `generos`
- `plataformas`
- `videojuegos_plataformas`
- `usuarios`

La relación entre videojuegos y plataformas es de muchos a muchos y se
realiza mediante la tabla intermedia `videojuegos_plataformas`.

La aplicación utiliza **consultas parametrizadas** para evitar insertar
directamente los valores recibidos por el usuario dentro de las
consultas SQL.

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
- Obtención de información relacionada mediante `JOIN`.

### Otras entidades

La API también trabaja con:

- Desarrolladores.
- Géneros.
- Plataformas.
- Usuarios.

## Paginación, filtros, búsqueda y ordenamiento

La consulta de videojuegos permite utilizar parámetros como:

``` text
/videojuegos?page=1&limit=10
```

La API devuelve información relacionada con la paginación:

``` json
{
  "total": 32,
  "pagina": 1,
  "limite": 10,
  "totalPaginas": 4,
  "videojuegos": []
}
```

También se pueden aplicar condiciones de búsqueda, filtros y
ordenamiento mediante parámetros de consulta.

## Autenticación

La autenticación utiliza **JSON Web Tokens (JWT)**.

Cuando un usuario inicia sesión correctamente, se genera un token
firmado utilizando una clave secreta almacenada en variables de entorno.

El token contiene información básica del usuario, por ejemplo:

``` json
{
  "id": 1,
  "rol": "admin"
}
```

Las rutas protegidas utilizan un middleware que:

1. Obtiene el token desde el header `Authorization`.
2. Extrae el token enviado como `Bearer Token`.
3. Verifica su autenticidad mediante JWT.
4. Obtiene la información almacenada en el token.
5. Guarda dicha información en `req.usuario`.
6. Permite continuar con la petición.

### Autorización por roles

La aplicación utiliza roles para controlar determinadas operaciones.

Actualmente existe un rol de administrador utilizado para proteger
operaciones de modificación de información.

Ejemplo:

``` text
Authorization: Bearer <token>
```

El middleware de autorización consulta:

``` javascript
req.usuario.rol
```

y determina si el usuario tiene permiso para realizar la operación.

## Contraseñas

Las contraseñas no se almacenan directamente en la base de datos.

Antes de crear un usuario, la contraseña se transforma mediante
`bcrypt`:

``` javascript
const passwordHasheada = await bcrypt.hash(password, 10);
```

Durante el inicio de sesión se utiliza `bcrypt.compare()` para comparar
la contraseña proporcionada con el hash almacenado.

## Validación

La aplicación utiliza **Zod** para validar los datos recibidos.

La validación se realiza mediante middleware antes de que la petición
llegue al controlador.

El proceso es:

``` text
Request
   ↓
Middleware de validación
   ↓
¿Datos válidos?
   ├── Sí → continúa la petición
   └── No → respuesta de error
```

Esto permite evitar que datos inválidos lleguen a las capas encargadas
de procesar la lógica de negocio o realizar operaciones en la base de
datos.

## Manejo de errores

La aplicación utiliza una clase personalizada:

``` javascript
ErrorApp
```

Los errores son propagados hasta un middleware global encargado de
generar la respuesta HTTP correspondiente.

Los errores controlados pueden indicar un código HTTP específico, por
ejemplo:

- `400 Bad Request`
- `401 Unauthorized`
- `403 Forbidden`
- `404 Not Found`

Los errores inesperados generan una respuesta:

``` text
500 Internal Server Error
```

## Transacciones

Las operaciones que realizan varias modificaciones relacionadas utilizan
**transacciones de PostgreSQL**.

Para ejecutar correctamente una transacción se utiliza un mismo cliente
obtenido desde el `pool`:

``` text
Pool
  ↓
Cliente
  ↓
BEGIN
  ↓
Operaciones
  ↓
COMMIT
```

Si alguna operación falla:

``` text
ROLLBACK
```

Esto permite que las operaciones relacionadas se comporten como una
única unidad de trabajo.

Por ejemplo, al crear un videojuego:

1. Se crea el videojuego.
2. Se obtiene el ID generado.
3. Se crean las relaciones con las plataformas.
4. Si todo funciona correctamente → `COMMIT`.
5. Si alguna operación falla → `ROLLBACK`.

El mismo cliente de PostgreSQL se utiliza durante toda la transacción
para garantizar que todas las operaciones pertenezcan a la misma
sesión/transacción.

## Redis

El proyecto utiliza **Redis 7** como sistema de cache.

Redis se ejecuta mediante Docker Compose y comparte una red interna con
PostgreSQL y la API.

Los servicios se comunican mediante los nombres de los servicios
definidos en `docker-compose.yml`.

``` text
red_videojuegos
├── api_videojuegos
├── postgres_db
└── redis_db
```

## Docker

La aplicación está contenerizada utilizando **Docker**.

El proyecto cuenta con un `Dockerfile` para crear la imagen de la API.

Además, Docker Compose permite levantar los servicios necesarios:

``` text
┌─────────────────────────────────────┐
│          red_videojuegos             │
│                                     │
│   ┌───────────────┐                 │
│   │      API      │                 │
│   │     :1234     │                 │
│   └───────┬───────┘                 │
│           │                         │
│      ┌────┴─────┐                   │
│      │          │                   │
│  PostgreSQL   Redis                 │
│    :5432      :6379                 │
│                                     │
└─────────────────────────────────────┘
```

Servicios definidos en Docker Compose:

- `api_videojuegos`
- `postgres_db`
- `redis_db`

### Comandos principales

Levantar todos los servicios:

``` bash
docker compose up -d
```

Ver el estado de los contenedores:

``` bash
docker compose ps
```

Ver los logs:

``` bash
docker compose logs
```

Detener los servicios:

``` bash
docker compose down
```

## Variables de entorno

El proyecto utiliza un archivo `.env` para almacenar configuraciones que
no deben escribirse directamente en el código.

Ejemplo:

``` ini
PORT_API=1234

HOST_BD_POSTGRESQL=postgres_db
PORT_BD_POSTGRESQL=5432
USER_BD_POSTGRESQL=postgres
PASSWORD_BD_POSTGRESQL=tu_password
NAME_BD_POSTGRESQL=videojuegos

HOST_REDIS=redis_db
PORT_REDIS=6379

JWT_SECRET=tu_clave_secreta
```

Los valores anteriores son únicamente un ejemplo.

**No se deben subir credenciales reales al repositorio.**

>  El archivo `.env` y `node_modules/` se encuentra incluido en `.gitignore`.

## Instalación

Clonar el repositorio:

``` bash
git clone <URL_DEL_REPOSITORIO>
```

Entrar al proyecto:

``` bash
cd api_videojuegos_linux
```

Instalar las dependencias:

``` bash
npm install
```

Crear y configurar el archivo `.env`.

Después, levantar los servicios mediante Docker Compose:

``` bash
docker compose up -d
```

La API estará disponible en:

``` text
http://localhost:1234
```

## Ejemplo

Consulta de videojuegos con paginación:

``` http
GET http://localhost:1234/api/videojuegos?page=1&limit=10
```

Ejemplo de respuesta:

``` json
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
}...
```

## Estructura del proyecto

``` text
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
│   └── app.js
│
├── pruebas/
│
├── .env
├── .gitignore
├── docker-compose.yml
├── Dockerfile
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## Estado del proyecto

Proyecto funcional de aprendizaje de desarrollo backend.

Durante el desarrollo se aplicaron conceptos como:

- APIs REST.
- Separación de responsabilidades.
- Arquitectura por capas.
- PostgreSQL.
- Consultas SQL parametrizadas.
- Relaciones entre tablas.
- `JOINs`.
- Paginación.
- Filtros.
- Búsqueda.
- Ordenamiento.
- Transacciones.
- Manejo de errores.
- Validación con Zod.
- Autenticación mediante JWT.
- Autorización mediante roles.
- Hash de contraseñas con bcrypt.
- Cache con Redis.
- Docker.
- Docker Compose.
- Redes internas entre contenedores.
- Variables de entorno.
- Git y GitHub.

Este proyecto forma parte de mi proceso de aprendizaje en desarrollo
backend con **JavaScript, Node.js, Express y PostgreSQL**.
