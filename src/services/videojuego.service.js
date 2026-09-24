import { actualizarVideojuegoBd, crearVideojuegoBd, eliminarVideojuegoBd, obtenerPlataformasBd, obtenerTotalVideojuegosSegunCondicionesBd, obtenerVideojuegoPorIdBd, obtenerVideojuegosSinPlataformasPorPartesBd } from "../models/videojuego.model.js";
import { crearRelacionVideojuegosPlataformas, eliminarRelacionVideojuegosPlataformas } from "../models/videojuego_plataforma.model.js";
import { crearObjetoParametros } from "../utils/crearObjetoParametros.js";
import { crearObjetoVideojuegoConArrayPlataformas } from "../utils/crearObjetoVideojuegoConArrayPlataformas.js";
import { obtenerCondicionesValores } from "../utils/obtenerCondicionesValores.js";
import { pool } from '../config/conexion.js';

export const crearVideojuegoService = async (videojuego) => {
    const cliente = await pool.connect();
    let transaccionIniciada = false;

    try {
        await cliente.query('BEGIN');

        transaccionIniciada = true;

        const id_videojuego_creado = await crearVideojuegoBd(cliente, videojuego.nombreVideojuego, videojuego.precioVideojuego, videojuego.anioVideojuego, videojuego.idDesarrollador, videojuego.idGenero);

        for (let id_plataforma of videojuego.plataformas) {
            await crearRelacionVideojuegosPlataformas(cliente, id_videojuego_creado, id_plataforma);
        }

        await cliente.query('COMMIT');

        const videojuego_creado = await obtenerVideojuegoPorIdBd(id_videojuego_creado);

        return videojuego_creado;
    } catch (error) {
        if (transaccionIniciada) {
            try {
                await cliente.query('ROLLBACK');
            } catch (rollbackError) {
                console.error("No se pudo hacer ROLLBACK:", rollbackError);
            }
        }
        throw error;
    } finally {
        cliente.release();
    }
}

//las 3 funciones de abajo ayudan a la 3 funcion: obtenerVideojuegosService();
const obtenerNParametrosEIds = (videojuegosSinPlataformas) => {
    const nParametros = [];
    const ids = [];

    for (let i = 0; i < videojuegosSinPlataformas.length; i++) {
        nParametros.push(`$${i + 1}`);
        ids.push(videojuegosSinPlataformas[i].id_videojuego);
    }
    const parametros = nParametros.join(",");
    return { parametros, ids };
}

const crearMapaVideojuegos = (videojuegosSinPlataformas, plataformas) => {
    const mapaVideojuegos = new Map();
    for (let videojuego of videojuegosSinPlataformas) {
        const objeto_videojuego_con_plataformas = crearObjetoVideojuegoConArrayPlataformas(videojuego);
        mapaVideojuegos.set(videojuego.id_videojuego, objeto_videojuego_con_plataformas);
    }

    for (let plataforma of plataformas) {
        const videojuego_existente = mapaVideojuegos.get(plataforma.id_videojuego);

        videojuego_existente.plataformas.push(plataforma.nombre_plataforma);
    }

    return mapaVideojuegos;
}

const crearObjetoRespuestaCorrecta = (totalVideojuegos, objetoParametrosValido, valoresMapaVideojuegos) => {
    const objetoRespuestaCorrecta = {
        total: 0,
        pagina: 0,
        limite: 0,
        totalPaginas: 0,
        videojuegos: []
    }

    objetoRespuestaCorrecta.total = totalVideojuegos;
    objetoRespuestaCorrecta.pagina = objetoParametrosValido.paginacion.page;
    objetoRespuestaCorrecta.limite = objetoParametrosValido.paginacion.limit;
    objetoRespuestaCorrecta.totalPaginas = Math.ceil(objetoRespuestaCorrecta.total / objetoRespuestaCorrecta.limite);

    for (let videojuego of valoresMapaVideojuegos) {
        objetoRespuestaCorrecta.videojuegos.push(videojuego);
    }

    return objetoRespuestaCorrecta;
}

export const obtenerVideojuegosService = async (objetoQuery) => {
    const objetoParametros = crearObjetoParametros(objetoQuery);
    const { condicionesAndSeparadas, condiciones_order_separadas, valores, limit, offset, nValoresWhere } = obtenerCondicionesValores(objetoParametros);
    const totalVideojuegos = await obtenerTotalVideojuegosSegunCondicionesBd(condicionesAndSeparadas, valores);

    valores.push(limit);
    valores.push(offset);

    const videojuegosSinPlataformas = await obtenerVideojuegosSinPlataformasPorPartesBd(condicionesAndSeparadas, condiciones_order_separadas, valores, nValoresWhere);

    const { parametros, ids } = obtenerNParametrosEIds(videojuegosSinPlataformas);
    const plataformas = await obtenerPlataformasBd(parametros, ids);
    const mapaVideojuegos = crearMapaVideojuegos(videojuegosSinPlataformas, plataformas);
    const valoresMapaVideojuegos = Array.from(mapaVideojuegos.values());

    const objetoRespuestaCorrecta = crearObjetoRespuestaCorrecta(totalVideojuegos, objetoParametros, valoresMapaVideojuegos);

    return objetoRespuestaCorrecta;
}

export const obtenerVideojuegoPorIdService = async (id_videojuego) => {
    const videojuego = await obtenerVideojuegoPorIdBd(id_videojuego);
    return videojuego;
}

export const actualizarVideojuegoService = async (id_videojuego, nombre_videojuego, precio_videojuego, anio_videojuego, id_desarrollador, id_genero, plataformas) => {
    const cliente = await pool.connect();
    let transaccionIniciada = false;

    try {
        await cliente.query('BEGIN');
        transaccionIniciada = true;
        await actualizarVideojuegoBd(cliente, id_videojuego, nombre_videojuego, precio_videojuego, anio_videojuego, id_desarrollador, id_genero);
        await eliminarRelacionVideojuegosPlataformas(cliente, id_videojuego);
        for (let id_plataforma of plataformas) {
            await crearRelacionVideojuegosPlataformas(cliente, id_videojuego, id_plataforma);
        }
        await cliente.query('COMMIT');

        const videojuego = await obtenerVideojuegoPorIdBd(id_videojuego);
        return videojuego;
    } catch (error) {
        if (transaccionIniciada) {
            try {
                await cliente.query('ROLLBACK');
            } catch (rollbackError) {
                console.error("No se pudo hacer ROLLBACK:", rollbackError);
            }
        }
        throw error;
    } finally {
        cliente.release();
    }
}

export const eliminarVideojuegoService = async (idEliminador, id_eliminar) => {
    await eliminarVideojuegoBd(idEliminador, id_eliminar);
}