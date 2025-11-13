import express from "express";
import { crearPedido, listarPedidos, actualizarPedidoParcial, eliminarPedido } from "../controllers/pedidoController.js";
import { verificarToken } from "../middleware/authMiddleware.js";
const router = express.Router();
router.post("/", verificarToken, crearPedido);
router.get("/", verificarToken, listarPedidos);
router.patch("/:id", verificarToken, actualizarPedidoParcial);
router.delete("/:id", verificarToken, eliminarPedido); 
export default router;
