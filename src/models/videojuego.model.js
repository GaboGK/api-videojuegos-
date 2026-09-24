import { pool } from "../config/conexion.js";
import { ErrorApp } from '../utils/ErrorApp.js';
import { crearObjetoVideojuegoConArrayPlataformas } from "../utils/crearObjetoVideojuegoConArrayPlataformas.js";

export const crearVideojuegoBd = async (cliente, nombreVideojuego, precioVideojuego, anioVideojuego, idDesarrollador, idGenero) => {
    const resultado = await cliente.query('INSERT INTO videojuegos (nombre_videojuego, precio_videojuego, anio_videojuego, id_desarrollador, id_genero) VALUES($1, $2, $3, $4, $5) RETURNING id_videojuego', [nombreVideojuego, precioVideojuego, anioVideojuego, idDesarrollador, idGenero]);
    return resultado.rows[0].id_videojuego;
};

export const obtenerVideojuegoPorIdBd = async (id) => {
    const resultadoBd = await pool.query('SELECT videojuegos.id_videojuego, videojuegos.nombre_videojuego, videojuegos.precio_videojuego, videojuegos.anio_videojuego, desarrolladores.nombre_desarrollador, generos.nombre_genero, plataformas.nombre_plataforma FROM videojuegos JOIN desarrolladores ON videojuegos.id_desarrollador= desarrolladores.id_desarrollador JOIN generos ON videojuegos.id_genero = generos.id_genero LEFT JOIN videojuegos_plataformas ON videojuegos.id_videojuego= videojuegos_plataformas.id_videojuego LEFT JOIN plataformas ON plataformas.id_plataforma= videojuegos_plataformas.id_plataforma WHERE videojuegos.id_videojuego= $1 AND videojuegos.activo= true', [id]);
    if (resultadoBd.rows.length === 0) {
        throw new ErrorApp('No existe el videojuego', 404);
    }

    const mapaVideojuego = new Map();

    for (let fila of resultadoBd.rows) {
        const videojuegoExistente = mapaVideojuego.get(fila.id_videojuego);

        if (videojuegoExistente) {
            if (fila.nombre_plataforma !== null) {
                videojuegoExistente.plataformas.push(fila.nombre_plataforma);
            }
        } else {
            const videojuego = crearObjetoVideojuegoConArrayPlataformas(fila);
            videojuego.plataformas.push(fila.nombre_plataforma);
            mapaVideojuego.set(fila.id_videojuego, videojuego);
        }
    }

    const idNumerico = Number(id);
    return mapaVideojuego.get(idNumerico);
}

export const obtenerVideojuegosSinPlataformasPorPartesBd = async (condicionesAnd, condiciones_order, valores, nValoresWhere) => {
    const sql = `SELECT videojuegos.id_videojuego, videojuegos.nombre_videojuego, videojuegos.precio_videojuego, videojuegos.anio_videojuego, desarrolladores.nombre_desarrollador, generos.nombre_genero FROM videojuegos JOIN desarrolladores ON videojuegos.id_desarrollador= desarrolladores.id_desarrollador JOIN generos ON videojuegos.id_genero= generos.id_genero WHERE activo=true ${condicionesAnd} ${condiciones_order} LIMIT $${nValoresWhere + 1} OFFSET $${nValoresWhere + 2}`;

    const resultadoBd = await pool.query(sql, valores);

    if (resultadoBd.rows.length === 0) {
        throw new ErrorApp('No hay resultados', 404);
    }

    return resultadoBd.rows;
}

export const obtenerPlataformasBd = async (nParametros, ids) => {
    const sql = `SELECT videojuegos.id_videojuego, plataformas.id_plataforma, plataformas.nombre_plataforma FROM plataformas JOIN videojuegos_plataformas ON videojuegos_plataformas.id_plataforma= plataformas.id_plataforma JOIN videojuegos ON videojuegos.id_videojuego= videojuegos_plataformas.id_videojuego WHERE videojuegos_plataformas.id_videojuego IN (${nParametros})`;
    const resultadoBd = await pool.query(sql, ids);

    return resultadoBd.rows;
}

export const obtenerTotalVideojuegosSegunCondicionesBd = async (condicionesAnd, valores_condiciones) => {
    const resultadoBd = await pool.query(`SELECT COUNT(*) AS total FROM videojuegos JOIN desarrolladores ON videojuegos.id_desarrollador = desarrolladores.id_desarrollador JOIN generos ON videojuegos.id_genero= generos.id_genero WHERE activo=true ${condicionesAnd}`, valores_condiciones);
    return resultadoBd.rows[0].total;
}

export const actualizarVideojuegoBd = async (cliente, id_valido_actualizar, nombre_valido, precio_valido, anio_valido, id_desarrollador_valido, id_genero_valido) => {
    const resultado = await cliente.query('UPDATE videojuegos SET nombre_videojuego = $1, precio_videojuego = $2, anio_videojuego = $3, id_desarrollador = $4, id_genero = $5 WHERE id_videojuego = $6 AND activo = true', [nombre_valido, precio_valido, anio_valido, id_desarrollador_valido, id_genero_valido, id_valido_actualizar]);
    if (resultado.rowCount === 0) {
        throw new ErrorApp('No existe el videojuego', 404);
    }
    return;
}

export const eliminarVideojuegoBd = async (idEliminador, id_eliminar) => {
    const resultado = await pool.query('UPDATE videojuegos SET activo=false, eliminado_por=$1 WHERE id_videojuego= $2', [idEliminador, id_eliminar]);
    if (resultado.rowCount === 0) {
        throw new ErrorApp('No existe el videojuego', 404);
    }
    return;
}