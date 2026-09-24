import redisClient from '../config/redis.js';

export const cacheMiddleware = (keyPrefix) => async (req, res, next) => {
  const cacheKey = `${keyPrefix}:${req.originalUrl}`;

  try {
    const cachedData = await redisClient.get(cacheKey);
    if (cachedData) {
      return res.status(200).json(JSON.parse(cachedData));
    }
  } catch (error) {
    console.error('Redis no responde al LEER, ignorando caché...', error);
  }

  res.sendAndCache = async (datos) => {
    try {
      await redisClient.set(cacheKey, JSON.stringify(datos), { EX: 3600 });
    } catch (redisError) {
      console.error('Error al guardar en Redis:', redisError);
    }
    return res.status(200).json(datos);
  };

  next();
};

