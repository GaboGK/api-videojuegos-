export const crearObjetoParametros = (objetoQuery) => { 
    const objetoParametros = {
        filtros: {},
        orden: {},
        paginacion: {}
    }

    const destinos= {
        page: 'paginacion',
        limit: 'paginacion',
        nombre_videojuego: 'filtros',
        precio_videojuego: 'filtros',
        anio_videojuego: 'filtros',
        nombre_desarrollador: 'filtros',
        nombre_genero: 'filtros',
        nombre_videojuego_asc: 'orden',
        nombre_videojuego_desc: 'orden',
        precio_mayor_a: `filtros`,
        precio_menor_a: 'filtros',
        precio_videojuego_asc: 'orden',
        precio_videojuego_desc: 'orden',
        anio_videojuego_asc: 'orden',
        anio_videojuego_desc: 'orden',
        nombre_desarrollador_asc: 'orden',
        nombre_desarrollador_desc: 'orden',
        nombre_genero_asc: 'orden',
        nombre_genero_desc: 'orden'
    }

    for (let [nombre_propiedad, valor_propiedad] of Object.entries(objetoQuery)) {
        objetoParametros[destinos[nombre_propiedad]][nombre_propiedad]= valor_propiedad;
    }

    return objetoParametros;
}