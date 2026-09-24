import { createClient } from 'redis';
import { HOST_REDIS, PORT_REDIS } from '../config/config.js';

const redisUrl = `redis://${HOST_REDIS}:${PORT_REDIS}`;

const redisClient = createClient({
    url: redisUrl
});

export default redisClient;
