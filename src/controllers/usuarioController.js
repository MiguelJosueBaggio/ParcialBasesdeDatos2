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

export const actualizarUsuario = async (req, res) => {
  const { id } = req.params;
  const datosActualizados = req.body;

  try {
    const usuario = await Usuario.findByIdAndUpdate(id, datosActualizados, {
      new: true,
      runValidators: true
    });

    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    res.json(usuario);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const eliminarUsuario = async (req, res) => {
  const { id } = req.params;

  try {
    const usuario = await Usuario.findByIdAndDelete(id);

    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    res.json({ msg: "Usuario eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const crearAdmin = async (req, res) => {
  try {
    const { nombre, email, password, direccion, telefono } = req.body;

    const existe = await Usuario.findOne({ email });
    if (existe) return res.status(400).json({ error: "Email ya registrado" });

    const nuevoAdmin = new Usuario({
      nombre,
      email,
      password,
      direccion,
      telefono,
      rol: "admin"
    });

    await nuevoAdmin.save();
    res.status(201).json({ msg: "Administrador creado correctamente", id: nuevoAdmin._id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};