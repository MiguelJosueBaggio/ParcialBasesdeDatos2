import Usuario from "../models/Usuario.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const registrar = async (req, res) => {
  try {
    const { nombre, email, password, direccion, telefono } = req.body;
    const existe = await Usuario.findOne({ email });
    if (existe) return res.status(400).json({ error: "Email ya registrado" });

    const nuevo = new Usuario({ nombre, email, password, direccion, telefono });
    await nuevo.save();
    res.status(201).json({ msg: "Usuario registrado correctamente" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const usuario = await Usuario.findOne({ email });
    if (!usuario) return res.status(400).json({ error: "Usuario no encontrado" });

    const valido = await usuario.compararPassword(password);
    if (!valido) return res.status(400).json({ error: "Contraseña incorrecta" });

    const token = jwt.sign({ id: usuario._id, rol: usuario.rol }, process.env.JWT_SECRET, { expiresIn: "8h" });
    res.json({ msg: "Login exitoso", token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
