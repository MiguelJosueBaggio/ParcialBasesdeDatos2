import express from "express";
import { verificarToken } from "../middleware/authMiddleware.js";
import { crearResena, listarResenasPorProducto, actualizarResenaParcial, eliminarResena } from "../controllers/resenaController.js";
const router = express.Router();
router.post("/", verificarToken, crearResena);
router.get("/producto/:productoId", verificarToken, listarResenasPorProducto);
router.patch("/:id", verificarToken, actualizarResenaParcial);
router.delete("/:id", verificarToken, eliminarResena); 
export default router;