import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import "./db/connection.js";

import productoRoutes from "./routes/productoRoutes.js";
import usuarioRoutes from "./routes/usuarioRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import pedidoRoutes from "./routes/pedidoRoutes.js";
import carritoRoutes from "./routes/carritoRoutes.js";
import categoriaRoutes from "./routes/categoriaRoutes.js";
import resenaRoutes from "./routes/resenaRoutes.js";


const app = express();

app.use(cors());
app.use(express.json());

// Rutas públicas
app.use("/api/auth", authRoutes);
app.use("/api/productos", productoRoutes);
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/categorias", categoriaRoutes);
app.use("/api/resenas", resenaRoutes);

// Rutas que normalmente podrían necesitar auth (ejemplo)
app.use("/api/carritos", carritoRoutes);
app.use("/api/pedidos", pedidoRoutes);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en puerto ${PORT}`));
