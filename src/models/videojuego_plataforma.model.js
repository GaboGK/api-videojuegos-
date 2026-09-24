import { pool } from "../config/conexion.js";

export const crearRelacionVideojuegosPlataformas = async (cliente, id_videojuego, id_plataforma) => {
    await cliente.query('INSERT INTO videojuegos_plataformas (id_videojuego, id_plataforma) VALUES($1, $2)', [id_videojuego, id_plataforma]);
}

export const eliminarRelacionVideojuegosPlataformas = async (cliente, id_videojuego) => {
    await cliente.query('DELETE FROM videojuegos_plataformas WHERE id_videojuego = $1', [id_videojuego]);
}