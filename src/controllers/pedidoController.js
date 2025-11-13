import Pedido from "../models/Pedido.js";
import Producto from "../models/Producto.js";
import Carrito from "../models/Carrito.js";

export const crearPedido = async (req, res) => {
  const usuario = req.user.id;
  const { items, desdeCarrito } = req.body;

  try {
    let itemsParaPedido = [];

    if (desdeCarrito) { //si hay carrito
      const carrito = await Carrito.findOne({ usuario });
      if (!carrito || carrito.items.length === 0) {
        return res.status(400).json({ error: "Carrito vacío" });
      }

      for (const it of carrito.items) { //recorre items de carrito y verifica si hay producto o stock
        const prod = await Producto.findById(it.producto);
        if (!prod) return res.status(404).json({ error: `Producto no encontrado: ${it.producto}` });
        if (prod.stock < it.cantidad) return res.status(400).json({ error: `Stock insuficiente para ${prod.nombre}` });

        itemsParaPedido.push({
          producto: prod._id,
          cantidad: it.cantidad,
          precioUnitario: prod.precio,
          subtotal: prod.precio * it.cantidad
        });

        prod.stock -= it.cantidad;
        await prod.save();
      }

      carrito.items = [];
      await carrito.save();

    } else { //si no hay carrito
      if (!items || !Array.isArray(items) || items.length === 0) { //si no hay items
        return res.status(400).json({ error: "Items requeridos" });
      }

      for (const it of items) { //recorre items y verifica si hay stock o producto
        const prod = await Producto.findById(it.producto);
        if (!prod) return res.status(404).json({ error: `Producto no encontrado: ${it.producto}` });
        if (prod.stock < it.cantidad) return res.status(400).json({ error: `Stock insuficiente para ${prod.nombre}` });

        itemsParaPedido.push({
          producto: prod._id,
          cantidad: it.cantidad,
          precioUnitario: prod.precio,
          subtotal: prod.precio * it.cantidad
        });

        prod.stock -= it.cantidad;
        await prod.save();
      }
    }

    const total = itemsParaPedido.reduce((s, i) => s + i.subtotal, 0); //recorre el array y obtiene el total
    const pedido = new Pedido({ usuario, items: itemsParaPedido, total });
    await pedido.save();

    res.status(201).json(pedido);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const listarPedidos = async (req, res) => {
  const pedidos = await Pedido.find()
    .populate("usuario", "nombre email")
    .populate("items.producto");
  res.json(pedidos);
};

export const actualizarPedidoParcial = async (req, res) => {
  const { id } = req.params;
  const cambios = req.body;

  try {
    const pedido = await Pedido.findByIdAndUpdate(id, cambios, {
      new: true,
      runValidators: true
    });

    if (!pedido) {
      return res.status(404).json({ error: "Pedido no encontrado" });
    }

    res.json(pedido);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const eliminarPedido = async (req, res) => {
  const { id } = req.params;

  try {
    const pedido = await Pedido.findByIdAndDelete(id);

    if (!pedido) {
      return res.status(404).json({ error: "Pedido no encontrado" });
    }

    res.json({ msg: "Pedido eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};