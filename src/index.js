import express from 'express';
import cinesRoutes from './routes/cines.routes.js';
import peliculasRoutes from './routes/peliculas.routes.js';

const app = express();

app.use(cinesRoutes);
app.use(peliculasRoutes);

app.listen(3000);

