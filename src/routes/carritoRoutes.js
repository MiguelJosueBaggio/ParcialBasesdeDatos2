import express from "express";
import { obtenerCarrito, agregarAlCarrito, quitarDelCarrito } from "../controllers/carritoController.js";
import { verificarToken } from "../middleware/authMiddleware.js";
const router = express.Router();
router.get("/:usuarioId", verificarToken, obtenerCarrito);
router.post("/:usuarioId/agregar", verificarToken, agregarAlCarrito);
router.post("/:usuarioId/quitar", verificarToken, quitarDelCarrito);
export default router;
