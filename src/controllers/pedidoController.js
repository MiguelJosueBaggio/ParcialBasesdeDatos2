import Pedido from "../models/Pedido.js";
import Producto from "../models/Producto.js";
import Carrito from "../models/Carrito.js";
import mongoose from "mongoose";

export const crearPedido = async (req, res) => {
  const { usuario, items, desdeCarrito } = req.body;

  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    let itemsParaPedido = [];

    if (desdeCarrito) {
      const carrito = await Carrito.findOne({ usuario }).session(session);
      if (!carrito || carrito.items.length === 0) throw new Error("Carrito vacío");
      for (const it of carrito.items) {
        const prod = await Producto.findById(it.producto).session(session);
        if (!prod) throw new Error("Producto no encontrado: " + it.producto);
        if (prod.stock < it.cantidad) throw new Error("Stock insuficiente para " + prod.nombre);
        itemsParaPedido.push({
          producto: prod._id,
          cantidad: it.cantidad,
          precioUnitario: prod.precio,
          subtotal: prod.precio * it.cantidad
        });
        prod.stock -= it.cantidad;
        await prod.save({ session });
      }
      carrito.items = [];
      await carrito.save({ session });
    } else {
      if (!items || !Array.isArray(items) || items.length === 0) throw new Error("Items requeridos");
      for (const it of items) {
        const prod = await Producto.findById(it.producto).session(session);
        if (!prod) throw new Error("Producto no encontrado: " + it.producto);
        if (prod.stock < it.cantidad) throw new Error("Stock insuficiente para " + prod.nombre);
        itemsParaPedido.push({
          producto: prod._id,
          cantidad: it.cantidad,
          precioUnitario: prod.precio,
          subtotal: prod.precio * it.cantidad
        });
        prod.stock -= it.cantidad;
        await prod.save({ session });
      }
    }

    const total = itemsParaPedido.reduce((s, i) => s + i.subtotal, 0);
    const pedido = new Pedido({ usuario, items: itemsParaPedido, total });
    await pedido.save({ session });

    await session.commitTransaction();
    session.endSession();

    res.status(201).json(pedido);
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    res.status(400).json({ error: err.message });
  }
};

export const listarPedidos = async (req, res) => {
  const pedidos = await Pedido.find().populate("usuario", "nombre email").populate("items.producto");
  res.json(pedidos);
};
