import mongoose from "mongoose";

const productoSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  descripcion: { type: String },
  categoria: { type: mongoose.Schema.Types.ObjectId, ref: "Categoria" },
  precio: { type: Number, required: true },
  stock: { type: Number, required: true, min: 0 },
  creadoEn: { type: Date, default: Date.now }
});

export default mongoose.model("Producto", productoSchema);
