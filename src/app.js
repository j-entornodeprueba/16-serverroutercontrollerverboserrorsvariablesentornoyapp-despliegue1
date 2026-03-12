import express from 'express';                                  //importo modulo de tercero 
import indexRouters from './routers/index.routers.js';           //importo mis propios modulos por eso va con extension y ruta completa
import usuariosRouters from './routers/usuarios.routers.js';

const app = express();


app.use(express.json());

app.use(indexRouters);
app.use('/api/v1', usuariosRouters);


app.use((req, res, next) => {
    res.status(404).json({
        message: 'ruta no encontrada'
    });
});

export default app;