import Carrito from "../models/Carrito.js";
import Producto from "../models/Producto.js";

export const obtenerCarrito = async (req, res) => {
  const { usuarioId } = req.params;
  let carrito = await Carrito.findOne({ usuario: usuarioId }).populate("items.producto");
  if (!carrito) {
    carrito = new Carrito({ usuario: usuarioId, items: [] });
    await carrito.save();
  }
  res.json(carrito);
};

export const agregarAlCarrito = async (req, res) => {
  const { usuarioId } = req.params;
  const { productoId, cantidad } = req.body;
  if (!productoId || !cantidad) return res.status(400).json({ error: "productoId y cantidad requeridos" });

  const producto = await Producto.findById(productoId);
  if (!producto) return res.status(404).json({ error: "Producto no encontrado" });
  if (producto.stock < cantidad) return res.status(400).json({ error: "Stock insuficiente" });

  let carrito = await Carrito.findOne({ usuario: usuarioId });
  if (!carrito) carrito = new Carrito({ usuario: usuarioId, items: [] });

  const idx = carrito.items.findIndex(i => i.producto.toString() === productoId);
  if (idx >= 0) {
    carrito.items[idx].cantidad += cantidad;
  } else {
    carrito.items.push({ producto: productoId, cantidad });
  }
  carrito.actualizadoEn = Date.now();
  await carrito.save();
  res.json(carrito);
};

export const quitarDelCarrito = async (req, res) => {
  const { usuarioId } = req.params;
  const { productoId } = req.body;
  let carrito = await Carrito.findOne({ usuario: usuarioId });
  if (!carrito) return res.status(404).json({ error: "Carrito no encontrado" });

  carrito.items = carrito.items.filter(i => i.producto.toString() !== productoId);
  carrito.actualizadoEn = Date.now();
  await carrito.save();
  res.json(carrito);
};
