import { crearUsuarioService, loguearUsuarioService } from '../services/usuario.service.js';

export const crearUsuario = async (req, res) => {
    const { nombre, email, password } = req.body;
    await crearUsuarioService(nombre, email, password);
    res.status(201).json({ message: 'Usuario creado correctamente' });
}

export const loguearUsuario = async (req, res) => {
    const { email, password } = req.body;
    const token = await loguearUsuarioService(email, password);
    res.status(200).json({ "token": token });
}