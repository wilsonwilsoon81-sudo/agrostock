// index.js
require('dotenv').config();
const express = require('express');
const { errors } = require('celebrate');
const cors = require('cors');
const connectDB = require('./config/mongoose');

// 1. Importar las rutas
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products'); // <-- ¡Asegúrate de que este nombre coincida con tu archivo!
const movementRoutes = require('./routes/movements');

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares globales
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
connectDB();

// 2. Usar las rutas
app.use('/auth', authRoutes);
app.use('/products', productRoutes); // <-- ¡Asegúrate de que este nombre coincida!
app.use('/movements', movementRoutes); // <-- ¡Asegúrate de que este nombre coincida!

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ message: '🌾 AgroStock API funcionando correctamente' });
});

// Manejo de errores de Celebrate (validaciones)
app.use(errors());

// Manejo de rutas no encontradas (404)
app.use((req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
