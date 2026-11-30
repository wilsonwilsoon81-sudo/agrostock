// controllers/authController.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Función auxiliar para generar el token
const generateToken = (user) => {
  return jwt.sign(
    { _id: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// REGISTRO
const signup = async (req, res) => {
  try {
    const { email, password, name } = req.body;

    // Verificar si el usuario ya existe
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'El correo ya está registrado' });
    }

    // Crear el usuario (el middleware de Mongoose hasheará la contraseña)
    const user = await User.create({ email, password, name });

    // Generar el token
    const token = generateToken(user);

    res.status(201).json({
      message: 'Usuario registrado exitosamente',
      token,
      user: {
        _id: user._id,
        email: user.email,
        name: user.name,
      },
    });
  } catch (error) {
    console.error('Error en signup:', error);
    res.status(500).json({ message: 'Error al registrar el usuario' });
  }
};

// LOGIN
const signin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Buscar al usuario
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    // Verificar la contraseña
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    // Generar el token
    const token = generateToken(user);

    res.json({
      message: 'Inicio de sesión exitoso',
      token,
      user: {
        _id: user._id,
        email: user.email,
        name: user.name,
      },
    });
  } catch (error) {
    console.error('Error en signin:', error);
    res.status(500).json({ message: 'Error al iniciar sesión' });
  }
};

// OBTENER DATOS DEL USUARIO AUTENTICADO
const getMe = async (req, res) => {
  try {
    const { _id, email, name } = req.user;
    res.json({ _id, email, name });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener los datos del usuario' });
  }
};

module.exports = { signup, signin, getMe };
