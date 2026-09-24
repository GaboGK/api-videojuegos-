import { pool } from "./conexion.js";

const crearTablaDesarrolladores = async () => {
    await pool.query("CREATE TABLE IF NOT EXISTS desarrolladores (id_desarrollador SERIAL PRIMARY KEY, nombre_desarrollador VARCHAR(100) NOT NULL)");
    console.log("Tabla desarrolladores creada");
}

const crearTablaGeneros = async () => {
    await pool.query("CREATE TABLE IF NOT EXISTS generos (id_genero SERIAL PRIMARY KEY, nombre_genero VARCHAR(100) NOT NULL)");
    console.log("Tabla generos creada");
}

const crearTablaPlataformas = async () => {
    await pool.query("CREATE TABLE IF NOT EXISTS plataformas (id_plataforma SERIAL PRIMARY KEY, nombre_plataforma VARCHAR(100) NOT NULL)");
    console.log("Tabla plataformas creada");
}

export const crearTablaUsuarios = async () => {
    await pool.query(`CREATE TABLE IF NOT EXISTS usuarios (id_usuario SERIAL PRIMARY KEY, nombre VARCHAR(100) NOT NULL, email VARCHAR(150) NOT NULL UNIQUE, contrasena VARCHAR(255) NOT NULL, rol VARCHAR(50) NOT NULL DEFAULT 'usuario')`);
    console.log("Tabla usuarios creada");
}

const crearTablaVideojuegos = async () => {
    await pool.query('CREATE TABLE IF NOT EXISTS videojuegos (id_videojuego SERIAL PRIMARY KEY, nombre_videojuego VARCHAR(150) NOT NULL, precio_videojuego NUMERIC(10, 2) NOT NULL, anio_videojuego INTEGER NOT NULL, id_desarrollador INTEGER NOT NULL REFERENCES desarrolladores(id_desarrollador), id_genero INTEGER NOT NULL REFERENCES generos(id_genero), activo BOOLEAN NOT NULL DEFAULT true, eliminado_por INTEGER REFERENCES usuarios(id_usuario))');
    console.log("Tabla videojuegos creada");
}

const crearTablaVideojuegosPlataformas = async () => {
    await pool.query('CREATE TABLE IF NOT EXISTS videojuegos_plataformas (id_videojuego INTEGER NOT NULL REFERENCES videojuegos(id_videojuego) ON DELETE CASCADE, id_plataforma INTEGER NOT NULL REFERENCES plataformas(id_plataforma), PRIMARY KEY (id_videojuego, id_plataforma))');
    console.log("Tabla puente videojuegos_plataformas creada");
}

export const inicializarTablas = async () => {
    await crearTablaDesarrolladores();
    await crearTablaGeneros();
    await crearTablaPlataformas();
    await crearTablaUsuarios();
    await crearTablaVideojuegos();
    await crearTablaVideojuegosPlataformas();
};