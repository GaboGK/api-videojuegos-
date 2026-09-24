import express from 'express';
import { validarRequest } from '../middlewares/validar.middleware.js';
import { videojuegoBodySchema, videojuegoParamSchema, videojuegoQuerySchema} from '../schemas/videojuego.schema.js';
import { cacheMiddleware } from '../middlewares/cache.middleware.js';
import { tokenMiddleware } from '../middlewares/token.middleware.js';
import { rolMiddleware } from '../middlewares/rol.middleware.js';
import { actualizarVideojuego, crearVideojuego, eliminarVideojuego, obtenerVideojuegoPorId, obtenerVideojuegos } from '../controllers/videojuego.controller.js';

export const videojuegosRouter = express.Router();

videojuegosRouter.post('/', tokenMiddleware, rolMiddleware, validarRequest(videojuegoBodySchema), crearVideojuego);
videojuegosRouter.get('/', validarRequest(videojuegoQuerySchema), cacheMiddleware('videojuegos'), obtenerVideojuegos);
videojuegosRouter.get('/:id_videojuego', validarRequest(videojuegoParamSchema), cacheMiddleware('videojuegos'), obtenerVideojuegoPorId);
videojuegosRouter.put('/:id_videojuego', tokenMiddleware, rolMiddleware, validarRequest(videojuegoParamSchema), validarRequest(videojuegoBodySchema), actualizarVideojuego); //put para todo el recurso
videojuegosRouter.delete('/:id_videojuego', tokenMiddleware, rolMiddleware, validarRequest(videojuegoParamSchema), eliminarVideojuego);
