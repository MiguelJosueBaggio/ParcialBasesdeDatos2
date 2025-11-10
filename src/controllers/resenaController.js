import Resena from "../models/Resena.js";

export const crearResena = async (req, res) => {
  const { producto, usuario, rating, comentario } = req.body;
  if (!producto || !usuario || !rating) return res.status(400).json({ error: "producto, usuario y rating son requeridos" });

  const nueva = new Resena({ producto, usuario, rating, comentario });
  await nueva.save();
  res.status(201).json(nueva);
};

export const listarResenasPorProducto = async (req, res) => {
  const { productoId } = req.params;
  const resenas = await Resena.find({ producto: productoId }).populate("usuario", "nombre email");
  res.json(resenas);
};
