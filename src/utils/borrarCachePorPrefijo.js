import redisClient from '../config/redis.js';

export const borrarCachePorPrefijo = async (prefijo) => {
    try {
        const patron = `${prefijo}*`;
        const llavesEncontradas = [];

        for await (const llave of redisClient.scanIterator({ MATCH: patron })) {
            llavesEncontradas.push(llave);
        }

        if (llavesEncontradas.length > 0) {
            for (const llaveRaw of llavesEncontradas) {
                const llaveTexto = String(llaveRaw).trim();

                if (llaveTexto && llaveTexto !== "") {
                    await redisClient.del(llaveTexto);
                }
            }
        }

    } catch (error) {
        console.error(`Error al limpiar la caché de ${prefijo}:`, error.message);
    }
}
