import express from "express";
import { listarUsuarios, crearUsuario, actualizarUsuario, eliminarUsuario } from "../controllers/usuarioController.js";
const router = express.Router();
router.get("/", listarUsuarios);
router.post("/", crearUsuario);
router.put("/:id", actualizarUsuario);
router.delete("/:id", eliminarUsuario);
export default router;
