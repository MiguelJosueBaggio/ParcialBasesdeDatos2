import Resena from "../models/Resena.js";
import Producto from "../models/Producto.js";
import Usuario from "../models/Usuario.js";
import mongoose from "mongoose";

export const crearResena = async (req, res) => {
  const { producto, usuario, rating, comentario } = req.body;
  if (!producto || !usuario || !rating) {
    return res.status(400).json({ error: "producto, usuario y rating son requeridos" });
  }

  // Validar existencia de producto y usuario
  const productoExistente = await Producto.findById(producto);
  const usuarioExistente = await Usuario.findById(usuario);

  if (!productoExistente || !usuarioExistente) {
    return res.status(404).json({ error: "Producto o usuario no encontrado" });
  }

  const nueva = new Resena({ producto, usuario, rating, comentario });
  await nueva.save();
  res.status(201).json(nueva);
};

export const listarResenasPorProducto = async (req, res) => {
  const { productoId } = req.params;
  const resenas = await Resena.find({ producto: productoId }).populate("usuario", "nombre email");
  res.json(resenas);
};

export const actualizarResenaParcial = async (req, res) => {
  const { id } = req.params;
  const cambios = req.body;

  try {
    const resena = await Resena.findByIdAndUpdate(id, cambios, {
      new: true,
      runValidators: true
    });

    if (!resena) {
      return res.status(404).json({ error: "Reseña no encontrada" });
    }

    res.json(resena);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const eliminarResena = async (req, res) => {
  const { id } = req.params;

  try {
    const resena = await Resena.findByIdAndDelete(id);

    if (!resena) {
      return res.status(404).json({ error: "Reseña no encontrada" });
    }

    res.json({ msg: "Reseña eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};