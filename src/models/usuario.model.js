import { ErrorApp } from "../utils/ErrorApp.js";
import { pool } from "../config/conexion.js";

export const crearUsuarioBd = async (nombre, email, passwordHasheada) => {
    await pool.query('INSERT INTO usuarios(nombre, email, contrasena) VALUES($1, $2, $3)', [nombre, email, passwordHasheada]);
}

export const obtenerUsuarioByEmailBd = async (email) => {
    const resultadoBd = await pool.query('SELECT * FROM usuarios WHERE email= $1', [email]);
    if (resultadoBd.rows.length === 0) {
        throw new ErrorApp("Usuario no encontrado", 404);
    }

    return resultadoBd.rows[0];
}