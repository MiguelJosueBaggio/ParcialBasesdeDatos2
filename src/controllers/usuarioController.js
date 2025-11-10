import Usuario from "../models/Usuario.js";

export const listarUsuarios = async (req, res) => {
  const usuarios = await Usuario.find().select("-password");
  res.json(usuarios);
};

export const crearUsuario = async (req, res) => {
  const nuevo = new Usuario(req.body);
  await nuevo.save();
  res.status(201).json({ msg: "Usuario creado", id: nuevo._id });
};
