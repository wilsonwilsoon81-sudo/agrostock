# 🌾 AgroStock

Sistema web de gestión de inventario agrícola diseñado para pequeños productores y cooperativas rurales. Permite registrar productos, controlar stock en tiempo real y monitorear movimientos de inventario (entradas y salidas) desde cualquier dispositivo.

## 📱 Capturas de Pantalla

### Dashboard principal
![Dashboard de AgroStock](screenshots/Dashboard.png)

### Página de Login
![Login de AgroStock](screenshots/Login.png)

### Página de Registro
![Registro de AgroStock](screenshots/Registro.png)

### Modal de Producto
![Modal de producto](screenshots/ModalProducto.png)

### Modal de Movimiento
![Modal de movimiento de inventario](screenshots/ModalMovimiento.png)

## 🎯 Problema que Resuelve

Los pequeños productores agrícolas en Latinoamérica frecuentemente gestionan su inventario de manera manual (cuadernos, hojas de cálculo), lo que genera:

- ❌ Pérdida de información por errores humanos
- ❌ Falta de visibilidad del stock real en tiempo real
- ❌ Dificultad para rastrear movimientos de productos
- ❌ Imposibilidad de calcular el valor total del inventario
- ❌ Dependencia de una sola persona que conoce el estado del inventario

**AgroStock** digitaliza este proceso con una interfaz simple y accesible, permitiendo a cualquier persona con un teléfono o computadora gestionar su inventario profesionalmente.

## ✨ Funcionalidades

### Autenticación
- ✅ Registro de usuarios con validación
- ✅ Inicio de sesión seguro con JWT
- ✅ Protección de rutas (solo usuarios autenticados)

### Gestión de Productos
- ✅ Crear productos agrícolas (nombre, categoría, precio, stock inicial)
- ✅ Listar todos los productos del usuario
- ✅ Editar información de productos
- ✅ Eliminar productos
- ✅ Indicador visual de stock (rojo: 0, ámbar: <10, verde: ≥10)

### Movimientos de Inventario
- ✅ Registrar entradas (compras, cosechas)
- ✅ Registrar salidas (ventas, consumo)
- ✅ Actualización automática del stock
- ✅ Validación de stock suficiente antes de salidas
- ✅ Historial completo de movimientos

### Dashboard
- ✅ Estadísticas en tiempo real (total productos, valor del inventario, movimientos)
- ✅ Interfaz responsive (funciona en móvil, tablet y desktop)
- ✅ Feedback visual para acciones del usuario

## 🛠️ Stack Tecnológico

### Backend
- **Node.js** - Entorno de ejecución JavaScript
- **Express.js** - Framework web minimalista
- **MongoDB** - Base de datos NoSQL
- **Mongoose** - ODM para MongoDB
- **JWT** - Autenticación con tokens
- **bcryptjs** - Hash de contraseñas
- **Celebrate/Joi** - Validación de datos

### Frontend
- **React.js** - Biblioteca de UI
- **Vite** - Build tool ultrarrápido
- **React Router** - Navegación SPA
- **Axios** - Cliente HTTP
- **Tailwind CSS** - Framework CSS utility-first

### Herramientas
- **Git/GitHub** - Control de versiones
- **Postman** - Pruebas de API
- **VS Code** - Editor de código

## 🏗️ Arquitectura del Proyecto
```
agrostock/
├── agrostock-backend/
│ ├── config/
│ │ └── mongoose.js # Conexión a MongoDB
│ ├── models/
│ │ ├── User.js # Modelo de usuario
│ │ ├── Product.js # Modelo de producto
│ │ └── Movement.js # Modelo de movimiento
│ ├── controllers/
│ │ ├── authController.js # Lógica de autenticación
│ │ ├── productController.js # Lógica de productos
│ │ └── movementController.js# Lógica de movimientos
│ ├── routes/
│ │ ├── auth.js # Rutas de autenticación
│ │ ├── products.js # Rutas de productos
│ │ └── movements.js # Rutas de movimientos
│ ├── middleware/
│ │ └── auth.js # Middleware JWT
│ ├── validations/
│ │ ├── authValidation.js
│ │ ├── productValidation.js
│ │ └── movementValidation.js
│ ├── index.js # Punto de entrada
│ └── .env # Variables de entorno
│
└── agrostock-frontend/
├── src/
│ ├── components/
│ │ ├── Navbar.jsx
│ │ ├── ProductCard.jsx
│ │ ├── ProductModal.jsx
│ │ └── MovementModal.jsx
│ ├── pages/
│ │ ├── Login.jsx
│ │ ├── Register.jsx
│ │ └── Dashboard.jsx
│ ├── context/
│ │ └── AuthContext.jsx # Estado global de autenticación
│ ├── services/
│ │ ├── api.js # Cliente Axios configurado
│ │ ├── auth.js
│ │ ├── products.js
│ │ └── movements.js
│ ├── App.jsx
│ └── main.jsx
└── .env.local # Variables de entorno
```

## 🔗 Endpoints de la API

### Autenticación
- POST /auth/signup # Registrar usuario
- POST /auth/signin # Iniciar sesión
- GET /auth/me # Obtener perfil del usuario autenticado

### Productos (requiere token JWT)
- POST /products # Crear producto
- GET /products # Listar productos del usuario
- PUT /products/:id # Actualizar producto
- DELETE /products/:id # Eliminar producto

### Movimientos (requiere token JWT)
- POST /movements # Registrar movimiento de stock
- GET /movements # Listar movimientos del usuario
- DELETE /movements/:id # Eliminar movimiento (revierte stock)


## 🚀 Cómo Ejecutar Localmente

### Requisitos previos
- Node.js v18 o superior
- MongoDB local o cuenta en MongoDB Atlas
- Git

### Backend
```bash
# Clonar repositorio
git clone https://github.com/tu-usuario/agrostock.git
cd agrostock/agrostock-backend

# Instalar dependencias
npm install

# Configurar variables de entorno
# Crear archivo .env con:
# PORT=3001
# MONGODB_URI=tu_uri_de_mongodb
# JWT_SECRET=tu_secreto_super_secreto
# NODE_ENV=development

# Iniciar servidor de desarrollo
npm run dev
```

## 🚀 Cómo Ejecutar Localmente

### Requisitos previos
- Node.js v18 o superior
- MongoDB local o cuenta en MongoDB Atlas
- Git

### Backend

```bash
# Clonar repositorio
git clone https://github.com/tu-usuario/agrostock.git
cd agrostock/agrostock-backend

# Instalar dependencias
npm install

# Configurar variables de entorno
# Crear archivo .env con:
# PORT=3001
# MONGODB_URI=tu_uri_de_mongodb
# JWT_SECRET=tu_secreto_super_secreto
# NODE_ENV=development

# Iniciar servidor de desarrollo
npm run dev
```
El backend estará disponible en http://localhost:3001

### Frontend
```bash
cd agrostock/agrostock-frontend

# Instalar dependencias
npm install

# Configurar variables de entorno
# Crear archivo .env.local con:
# VITE_API_URL=http://localhost:3001

# Iniciar servidor de desarrollo
npm run dev
```
El frontend estará disponible en http://localhost:5173

### 🔐 Seguridad Implementada
- ✅ Hash de contraseñas con bcryptjs (10 rondas de salt)
- ✅ Autenticación JWT con expiración de 7 días
- ✅ Validación de datos en backend con Joi
- ✅ Validación de stock antes de salidas
- ✅ Autorización por propietario (cada usuario solo ve sus productos)
- ✅ Variables de entorno para credenciales sensibles
- ✅ .gitignore para proteger archivos .env

### 📱 Responsive Design
- La aplicación está diseñada con enfoque mobile-first porque muchos productores agrícolas gestionan su inventario desde el teléfono en el campo.
- Móvil (< 768px): Layout de una columna, botones grandes
- Tablet (768px - 1024px): Grid de 2 columnas
- Desktop (> 1024px): Grid de 3 columnas, estadísticas visibles

### 🎯 Alcance del Proyecto
- ✅ Incluido
- Autenticación completa (registro, login, logout)
- CRUD de productos
- Sistema de movimientos con actualización automática de stock
- Dashboard con estadísticas
- Interfaz responsive
- Validaciones en frontend y backend

- ❌ No incluido (futuras mejoras)
- Reportes y exportación a Excel/PDF
- Gestión de múltiples usuarios por cooperativa
- Notificaciones de stock bajo
- Integración con código de barras
- App móvil nativa
- Modo offline para zonas sin internet

### 🚀 Deploy en Producción

## Backend (Render)
- Crear cuenta en Render.com
- Conectar repositorio de GitHub
- Crear nuevo "Web Service"
- Configurar variables de entorno:
- PORT=3001
- MONGODB_URI=...
- JWT_SECRET=...
- NODE_ENV=production
- Deploy automático con cada push a main

## Frontend (Vercel)
- Crear cuenta en Vercel.com
- Importar repositorio de GitHub
- Configurar build:
- Build Command: npm run build
- Output Directory: dist
- Configurar variable de entorno:
- VITE_API_URL=https://tu-backend-render.onrender.com
- Deploy automático con cada push a main

### 💡 Decisiones de Diseño
- ¿Por qué MERN y no otro stack?
- MongoDB: Flexibilidad para datos agrícolas que pueden evolucionar
- Express: Ligero y rápido para APIs REST
- React: Ecosistema maduro y componentes reutilizables
- Node.js: Un solo lenguaje en frontend y backend
- ¿Por qué Tailwind CSS y no CSS tradicional?
- Desarrollo 3-5x más rápido
- Diseño consistente sin archivos CSS separados
- Responsive nativo con breakpoints
- Bundle final más pequeño (solo incluye clases usadas)
- ¿Por qué JWT y no sesiones?
- Escalabilidad (stateless)
- Funciona en múltiples dominios
- Ideal para arquitecturas de microservicios futuras

### 🐛 Desafíos Enfrentados y Soluciones
1. Actualización atómica de stock
- Problema: Si dos usuarios registran movimientos simultáneos, el stock podría corromperse.
- Solución: En el controlador de movimientos, se valida el stock actual antes de crear el movimiento y se actualiza inmediatamente después, todo dentro de la misma operación.
```bash
// Verificar stock suficiente antes de salida
if (product.stock < quantity) {
  return res.status(400).json({
    message: `Stock insuficiente. Disponible: ${product.stock}`
  });
}
```
2. Reversión de stock al eliminar movimientos
- Problema: Si un usuario elimina un movimiento registrado por error, el stock queda desactualizado.
- Solución: Al eliminar un movimiento, se revierte automáticamente el stock del producto afectado.
```bash
if (movement.type === 'entrada') {
  product.stock -= movement.quantity;
} else {
  product.stock += movement.quantity;
}
```
3. Protección de datos por usuario
- Problema: Evitar que un usuario vea o modifique productos de otro usuario.
- Solución: Todas las queries incluyen el owner: req.user._id para filtrar solo datos del usuario autenticado.

### 📊 Métricas del Proyecto
- Líneas de código: ~2,500 (backend + frontend)
- Componentes React: 7
- Endpoints API: 11
- Modelos de datos: 3
- Tiempo de desarrollo: 3 semanas
- Cobertura de validación: 100% de inputs

### 👨‍💻 Sobre el Autor
- Wilson Rolando Herrera Romero
- Desarrollador Full Stack Junior
- Este proyecto fue desarrollado como parte de mi formación profesional, aplicando las mejores prácticas de desarrollo web moderno. Combino mi experiencia técnica con mi interés en soluciones tecnológicas para el sector agrícola latinoamericano.

- 📧 Email: wilson.wilsoon81@gmail.com
- 💼 LinkedIn: https://www.linkedin.com/in/wilson-herrera-romero/
- 🐙 GitHub: https://github.com/wilsonwilsoon81-sudo
- 🌐 Portafolio: https://wilsonwilsoon81-sudo.github.io/Portafolio/

### 📄 Licencia
Este proyecto está bajo la Licencia MIT. Ver el archivo LICENSE para más detalles.

### 🙏 Agradecimientos
MongoDB Atlas - Base de datos cloud gratuita para desarrollo

Tailwind CSS - Framework que aceleró el desarrollo del frontend

Comunidad de desarrollo - Por recursos y tutoriales abiertos

¿Tienes sugerencias o quieres contribuir? Abre un issue o envía un pull request.

⭐ Si este proyecto te fue útil, dale una estrella en GitHub.