import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { JWT_SECRET } from '../config/config.js';
import { crearUsuarioBd, obtenerUsuarioByEmailBd } from '../models/usuario.model.js';
import { ErrorApp } from '../utils/ErrorApp.js';

export const crearUsuarioService = async (nombre, email, password) => {
    const passwordHasheada = await bcrypt.hash(password, 10);

    await crearUsuarioBd(nombre, email, passwordHasheada);
}

export const loguearUsuarioService = async (email, password) => {
    const usuarioBd = await obtenerUsuarioByEmailBd(email);

    //comparo contraseña enviada por el usuario con la contraseña hasheada de la bd, la contraseña enviada por el usuario ya hasheada debe ser igual a su hash y retorna true o false
    const existe = await bcrypt.compare(password, usuarioBd.contrasena);
    if (!existe) { 
        throw new ErrorApp('Credenciales incorrectas', 401);
    } else { //si existe le creo un token y lo devuelvo despues de loguearlo
        const token = jwt.sign({ id_usuario: usuarioBd.id_usuario, rol: usuarioBd.rol }, JWT_SECRET, { expiresIn: "1h" });
        return token;
    }
}