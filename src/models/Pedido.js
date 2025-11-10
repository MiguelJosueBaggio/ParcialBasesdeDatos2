import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  producto: { type: mongoose.Schema.Types.ObjectId, ref: "Producto", required: true },
  cantidad: { type: Number, required: true, min: 1 },
  precioUnitario: { type: Number, required: true },
  subtotal: { type: Number, required: true }
});

const pedidoSchema = new mongoose.Schema({
  usuario: { type: mongoose.Schema.Types.ObjectId, ref: "Usuario", required: true },
  items: [itemSchema],
  total: { type: Number, required: true },
  estado: { type: String, enum: ["pendiente","procesando","enviado","entregado","cancelado"], default: "pendiente" },
  creadoEn: { type: Date, default: Date.now }
});

export default mongoose.model("Pedido", pedidoSchema);
