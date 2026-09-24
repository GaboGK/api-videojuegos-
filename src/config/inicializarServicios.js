import { pool } from "./conexion.js";
import { inicializarTablas } from './inicializarTablas.js'
import redisClient from './redis.js';

export const inicializarServicios = async () => {
    let clientePrueba;
    try {
        clientePrueba = await pool.connect();
        console.log("Conectado a PostgreSQL");

        await inicializarTablas();
        console.log("Tablas inicializadas correctamente");

        await redisClient.connect();
        console.log("Conectado a Redis");
    } catch (error) {
        console.error("Error al arrancar la app:", error);
        process.exit(1);
    } finally {
        if (clientePrueba) {
            clientePrueba.release();
        }
    }
}

export default inicializarServicios;