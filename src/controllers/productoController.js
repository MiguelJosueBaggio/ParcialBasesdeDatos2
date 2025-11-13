import Producto from "../models/Producto.js";
import Resena from "../models/Resena.js";

export const listarProductos = async (req, res) => {
  const { categoria, minPrecio, maxPrecio, search } = req.query;
  const filtro = {};
  if (categoria) filtro.categoria = categoria;
  if (minPrecio) filtro.precio = { ...filtro.precio, $gte: Number(minPrecio) };
  if (maxPrecio) filtro.precio = { ...filtro.precio, $lte: Number(maxPrecio) };
  if (search) filtro.nombre = { $regex: search, $options: "i" };

  const productos = await Producto.find(filtro).populate("categoria");
  res.json(productos);
};

export const crearProducto = async (req, res) => {
  const { nombre, precio, stock } = req.body;
  if (!nombre || precio == null || stock == null) {
    return res.status(400).json({ error: "nombre, precio y stock son requeridos" });
  }

  const nuevo = new Producto(req.body);
  await nuevo.save();
  res.status(201).json(nuevo);
};

export const topResenados = async (req, res) => {
  const agg = await Resena.aggregate([
    { $group: { _id: "$producto", avgRating: { $avg: "$rating" }, count: { $sum: 1 } } },
    { $sort: { avgRating: -1, count: -1 } },
    { $limit: 10 },
    { $lookup: { from: "productos", localField: "_id", foreignField: "_id", as: "producto" } },
    { $unwind: "$producto" },
    { $project: { producto: 1, avgRating: 1, count: 1 } }
  ]);
  res.json(agg);
};

export const actualizarProductoParcial = async (req, res) => {
  const { id } = req.params;
  const cambios = req.body;

  try {
    const producto = await Producto.findByIdAndUpdate(id, cambios, {
      new: true,
      runValidators: true
    });

    if (!producto) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.json(producto);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const eliminarProducto = async (req, res) => {
  const { id } = req.params;

  try {
    const producto = await Producto.findByIdAndDelete(id);

    if (!producto) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.json({ msg: "Producto eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};