import express from "express";
import { listarProductos, crearProducto, topResenados, actualizarProductoParcial, eliminarProducto } from "../controllers/productoController.js";
const router = express.Router();
router.get("/", listarProductos);
router.post("/", crearProducto);
router.get("/top-reseñados", topResenados);
router.patch("/:id", actualizarProductoParcial);
router.delete("/:id", eliminarProducto);  
export default router;
