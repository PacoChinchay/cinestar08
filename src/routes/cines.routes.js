import { Router } from "express";
import { getCine, getCines } from "../controllers/cine.controller.js";

const router = Router();

router.get('/cines', getCines);
router.get('/cines/:id', getCine);


export default router;