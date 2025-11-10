import express from "express";
import { crearResena, listarResenasPorProducto } from "../controllers/resenaController.js";
const router = express.Router();
router.post("/", crearResena);
router.get("/producto/:productoId", listarResenasPorProducto);
export default router;
