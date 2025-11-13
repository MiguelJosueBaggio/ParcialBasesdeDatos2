import express from "express";
import { crearResena, listarResenasPorProducto, actualizarResenaParcial, eliminarResena } from "../controllers/resenaController.js";
const router = express.Router();
router.post("/", crearResena);
router.get("/producto/:productoId", listarResenasPorProducto);
router.patch("/:id", actualizarResenaParcial);
router.delete("/:id", eliminarResena); 
export default router;
