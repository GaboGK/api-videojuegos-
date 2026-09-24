import { Router } from 'express';

import { usuariosRouter } from './usuario.routes.js';
import { videojuegosRouter } from './videojuego.routes.js';

const routerPrincipal = Router();

routerPrincipal.use('/usuarios', usuariosRouter);
routerPrincipal.use('/videojuegos', videojuegosRouter);

export default routerPrincipal;