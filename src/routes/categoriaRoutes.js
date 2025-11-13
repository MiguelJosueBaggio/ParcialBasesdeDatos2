import express from "express";
import { listarCategorias, crearCategoria, actualizarCategoriaParcial, eliminarCategoria } from "../controllers/categoriaController.js";
const router = express.Router();
router.get("/", listarCategorias);
router.post("/", crearCategoria);
router.patch("/:id", actualizarCategoriaParcial);
router.delete("/:id", eliminarCategoria);
export default router;
