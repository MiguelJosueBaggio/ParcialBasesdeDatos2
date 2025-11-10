import mongoose from "mongoose";

const carritoItemSchema = new mongoose.Schema({
  producto: { type: mongoose.Schema.Types.ObjectId, ref: "Producto", required: true },
  cantidad: { type: Number, required: true, min: 1 }
});

const carritoSchema = new mongoose.Schema({
  usuario: { type: mongoose.Schema.Types.ObjectId, ref: "Usuario", required: true, unique: true },
  items: [carritoItemSchema],
  actualizadoEn: { type: Date, default: Date.now }
});

export default mongoose.model("Carrito", carritoSchema);
