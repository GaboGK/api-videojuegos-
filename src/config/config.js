import dotenv from 'dotenv/config.js';

const PORT_API= process.env.PORT_API;
const HOST_BD = process.env.HOST_BD_POSTGRESQL;
const PORT_BD = process.env.PORT_BD_POSTGRESQL;
const USER_BD = process.env.USER_BD_POSTGRESQL;
const PASSWORD_BD = process.env.PASSWORD_BD_POSTGRESQL;
const NAME_BD = process.env.NAME_BD_POSTGRESQL;
const JWT_SECRET = process.env.JWT_SECRET;
const HOST_REDIS = process.env.HOST_REDIS;
const PORT_REDIS = process.env.PORT_REDIS;

export {
    PORT_API,
    HOST_BD,
    PORT_BD,
    USER_BD,
    PASSWORD_BD,
    NAME_BD,
    JWT_SECRET,
    HOST_REDIS,
    PORT_REDIS
};