import axios from 'axios';

// PRUEBA TEMPORAL: Hardcodeamos la URL para descartar fallos de variables de entorno en Vercel
const API_URL = 'https://agrostock-0scl.onrender.com'; 

const API = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

// Interceptor para agregar token automáticamente
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default API;
