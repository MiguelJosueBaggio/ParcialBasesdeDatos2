import express from "express";
import { listarCategorias, crearCategoria } from "../controllers/categoriaController.js";
const router = express.Router();
router.get("/", listarCategorias);
router.post("/", crearCategoria);
export default router;
