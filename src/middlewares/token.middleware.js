import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config/config.js';
import { ErrorApp } from '../utils/ErrorApp.js';

export const tokenMiddleware = (req, res, next) => {

    const autorizacion = req.headers.authorization;

    if (!autorizacion || autorizacion.split(" ")[0] !== "Bearer") {
        return res.status(401).json({ error: "Token con formato incorrecto" });
    }

    try {
        const token = autorizacion.split(" ")[1]; //saca el token de ["Bearer","token"]
        const informacionUsuarioDesdeToken = jwt.verify(token, JWT_SECRET)//se verifica la autenticidad del token comparandolo con el enviado por el usuario y el que se supone que brindo el mismo con la forma secreta del servidor, osea si lo firmo el servidor o esta alterado
        req.usuario = informacionUsuarioDesdeToken;
        next();
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({ "Error": "Token expirado" });
        }

        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({
                "Error": "Token inválido o alterado. Acceso denegado."
            });
        }

        next(new ErrorApp("Error al verificar el token", 401));
    }
}