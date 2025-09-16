import { Router } from "express";
import { getPeliculaById, getPeliculas, getPeliculasByEstado } from "../controllers/pelicula.controller.js";

const router = Router();

router.get('/peliculas',getPeliculas);
router.get('/peliculas/:estado',getPeliculasByEstado);
router.get('/pelicula/:id', getPeliculaById);


export default router;