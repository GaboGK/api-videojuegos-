import { ZodError } from 'zod';
import { ErrorApp } from '../utils/ErrorApp.js';

export const erroresMiddleware = (error, req, res, next) => {

    if (error instanceof SyntaxError && error.status === 400 && (error.type === 'entity.parse.failed' || 'body' in error)) {
        return res.status(400).json({
            "Error": "El cuerpo de la petición no es un JSON válido. Revisa que no falten valores o sobren comas."
        });
    }

    if (error instanceof ZodError) {
        return res.status(400).json({ "status": "Error de validación", "detalles": error.issues.map(err => ({ "campo": err.path.join('.').replace(/^(body|params|query)\./, ''), "mensaje": err.message })) });
    }

    if (error instanceof ErrorApp) {
        return res.status(error.statusCode).json({ "Error": error.message });
    }

    if (error.code === '23503') {
        return res.status(400).json({ "Error": "Algún ID referenciado no existe en el sistema." });
    }

    if (error.code === '23505') {
        return res.status(400).json({ "Error": "Ya existe un registro con esos datos duplicados." });
    }

    if (error.code === '22P02') {
        return res.status(400).json({ "Error": "El formato de los datos enviados es inválido." });
    }

    console.log("Error no controlado:", error);

    return res.status(500).json({ "Error": "Error interno del servidor" });
};
