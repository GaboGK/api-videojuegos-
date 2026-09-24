import pg from 'pg';
const { Pool } = pg;
import { HOST_BD, PORT_BD, USER_BD, PASSWORD_BD, NAME_BD } from './config.js';

export const pool = new Pool({
    host: HOST_BD,
    port: PORT_BD,
    user: USER_BD,
    password: PASSWORD_BD,
    database: NAME_BD
});