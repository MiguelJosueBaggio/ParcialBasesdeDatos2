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

export const actualizarCategoriaParcial = async (req, res) => {
  const { id } = req.params;
  const cambios = req.body;

  try {
    const categoria = await Categoria.findByIdAndUpdate(id, cambios, {
      new: true,
      runValidators: true
    });

    if (!categoria) {
      return res.status(404).json({ error: "Categoría no encontrada" });
    }

    res.json(categoria);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const eliminarCategoria = async (req, res) => {
  const { id } = req.params;

  try {
    const categoria = await Categoria.findByIdAndDelete(id);

    if (!categoria) {
      return res.status(404).json({ error: "Categoría no encontrada" });
    }

    res.json({ msg: "Categoría eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};