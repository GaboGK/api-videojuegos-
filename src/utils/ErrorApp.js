export class ErrorApp extends Error {
    constructor(mensaje, statusCode) {
        super(mensaje);
        this.statusCode= statusCode;
        Error.captureStackTrace(this, this.constructor); //para mostrar la traza del error en consola
    }
}