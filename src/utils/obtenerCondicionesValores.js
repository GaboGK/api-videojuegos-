export const obtenerCondicionesValores = (objetoParametros) => {
    const page = Number(objetoParametros.paginacion.page);
    const limit = Number(objetoParametros.paginacion.limit);
    const offset = (page - 1) * limit;

    const condicionesAnd = [];
    const condiciones_order = [];
    let condicionesAndSeparadas = '';
    let condiciones_order_separadas = '';

    const valores = [];
    let nValoresWhere = 0;

    const traduccionesWhere = {
        nombre_videojuego: 'videojuegos.nombre_videojuego=',
        precio_mayor_a: 'videojuegos.precio_videojuego>=',
        precio_menor_a: 'videojuegos.precio_videojuego<=',
        anio_videojuego: 'videojuegos.anio_videojuego=',
        nombre_desarrollador: 'desarrolladores.nombre_desarrollador=',
        nombre_genero: 'generos.nombre_genero='
    }

    const traduccionesOrder = {
        nombre_videojuego_asc: 'videojuegos.nombre_videojuego ASC',
        nombre_videojuego_desc: 'videojuegos.nombre_videojuego DESC',
        precio_videojuego_asc: 'videojuegos.precio_videojuego ASC',
        precio_videojuego_desc: 'videojuegos.precio_videojuego DESC',
        anio_videojuego_asc: 'videojuegos.anio_videojuego ASC',
        anio_videojuego_desc: 'videojuegos.anio_videojuego DESC',
        nombre_desarrollador_asc: 'desarrolladores.nombre_desarrollador ASC',
        nombre_desarrollador_desc: 'desarrolladores.nombre_desarrollador DESC'
    }

    for (let [nombre_propiedad, valor_propiedad] of Object.entries(objetoParametros.filtros)) {
        condicionesAnd.push(`${traduccionesWhere[nombre_propiedad]} $${valores.length + 1}`);
        nValoresWhere++;
        valores.push(valor_propiedad);
    }

    for (let nombre_propiedad of Object.keys(objetoParametros.orden)) {
        condiciones_order.push(traduccionesOrder[nombre_propiedad]);
    }

    if (condicionesAnd.length > 0) {
        condicionesAndSeparadas = `AND ${condicionesAnd.join(" AND ")}`;
    }

    if (condiciones_order.length > 0) {
        condiciones_order_separadas = `ORDER BY ${condiciones_order}`;
    }

    return {
        condicionesAndSeparadas,
        condiciones_order_separadas,
        valores,
        limit,
        offset,
        nValoresWhere
    }
}