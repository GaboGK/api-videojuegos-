import express from 'express';

import inicializarServicios from './config/inicializarServicios.js';
import routerPrincipal from './routes/index.js';

import { erroresMiddleware } from './middlewares/error.middleware.js';

const app = express();

await inicializarServicios();

app.use(express.json());

app.use('/api', routerPrincipal);

app.use(erroresMiddleware);

export default app;