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
// Configuración de CORS para múltiples entornos
// Configuración de CORS limpia y lógica
// Configuración de CORS a prueba de fallos para Vercel + Local
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3001'
];

app.use(cors({
  origin: function (origin, callback) {
    // 1. Permitir peticiones sin origen (Postman, móviles, etc.)
    if (!origin) return callback(null, true);
    
    // 2. Permitir si está en la lista O si termina en .vercel.app (seguro para Vercel)
    if (allowedOrigins.indexOf(origin) !== -1 || origin.endsWith('.vercel.app')) {
      callback(null, true);
    } else {
      console.log('⚠️ Origen bloqueado por CORS:', origin);
      callback(new Error('No permitido por CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  credentials: true,
  optionsSuccessStatus: 200
}));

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
