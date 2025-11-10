import Categoria from "../models/Categoria.js";

export const listarCategorias = async (req, res) => {
  const cats = await Categoria.find();
  res.json(cats);
};

export const crearCategoria = async (req, res) => {
  const cat = new Categoria(req.body);
  await cat.save();
  res.status(201).json(cat);
};
