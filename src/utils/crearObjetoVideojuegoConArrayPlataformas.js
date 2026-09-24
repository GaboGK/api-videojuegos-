export const crearObjetoVideojuegoConArrayPlataformas = (filaVideojuegos) => {
    const videojuego = {
        id_videojuego: filaVideojuegos.id_videojuego,
        nombre_videojuego: filaVideojuegos.nombre_videojuego,
        precio_videojuego: filaVideojuegos.precio_videojuego,
        anio_videojuego: filaVideojuegos.anio_videojuego,
        nombre_desarrollador: filaVideojuegos.nombre_desarrollador,
        nombre_genero: filaVideojuegos.nombre_genero,
        plataformas: []
    }

    return videojuego;
}