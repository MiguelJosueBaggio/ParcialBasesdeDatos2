import express from "express";
import { crearPedido, listarPedidos } from "../controllers/pedidoController.js";
import { verificarToken } from "../middleware/authMiddleware.js";
const router = express.Router();
router.post("/", verificarToken, crearPedido);
router.get("/", verificarToken, listarPedidos);
export default router;
