import express from 'express';
import { crearUsuario, loguearUsuario } from '../controllers/usuario.controller.js';
import { validarRequest } from '../middlewares/validar.middleware.js';
import { registerUsuarioSchema, logearUsuarioSchema } from '../schemas/usuario.schema.js';

export const usuariosRouter = express.Router();

usuariosRouter.post('/register', validarRequest(registerUsuarioSchema), crearUsuario);
usuariosRouter.post('/login', validarRequest(logearUsuarioSchema), loguearUsuario);