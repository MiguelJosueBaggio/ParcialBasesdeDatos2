import express from "express";
import { listarProductos, crearProducto, topResenados } from "../controllers/productoController.js";
const router = express.Router();
router.get("/", listarProductos);
router.post("/", crearProducto);
router.get("/top-reseñados", topResenados);
export default router;
