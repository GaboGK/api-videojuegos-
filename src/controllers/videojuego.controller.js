import { actualizarVideojuegoService, crearVideojuegoService, eliminarVideojuegoService, obtenerVideojuegoPorIdService, obtenerVideojuegosService } from '../services/videojuego.service.js';
import { borrarCachePorPrefijo } from '../utils/borrarCachePorPrefijo.js';

export const crearVideojuego = async (req, res) => {
    const videojuego_creado = await crearVideojuegoService(req.body);
    await borrarCachePorPrefijo('videojuegos');
    res.status(201).json(videojuego_creado);
}

export const obtenerVideojuegos = async (req, res) => {
    const videojuegos = await obtenerVideojuegosService(req.queryValida);
    res.sendAndCache(videojuegos);
}

export const obtenerVideojuegoPorId = async (req, res) => {
    const videojuego = await obtenerVideojuegoPorIdService(req.params.id_videojuego);
    res.sendAndCache(videojuego);
}

export const actualizarVideojuego = async (req, res) => {
    const videojuego_actualizado = await actualizarVideojuegoService(req.params.id_videojuego, req.body.nombre_videojuego, req.body.precio_videojuego, req.body.anio_videojuego, req.body.id_desarrollador, req.body.id_genero, req.body.plataformas);
    await borrarCachePorPrefijo('videojuegos');
    res.status(200).json(videojuego_actualizado);
}

export const eliminarVideojuego = async (req, res) => {
    await eliminarVideojuegoService(req.usuario.id_usuario,req.params.id_videojuego);
    await borrarCachePorPrefijo('videojuegos');
    res.status(200).json({ "Confirmacion": "Videojuego eliminado" });
}