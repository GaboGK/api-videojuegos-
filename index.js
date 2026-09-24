import app from './src/app.js';
import { PORT_API } from './src/config/config.js';

app.listen(PORT_API, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT_API}`);
})