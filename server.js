// server.js - Servicio ACQUIRE
require('dotenv').config(); // Cargar variables de entorno lo primero

const express = require('express');
const mongoose = require('mongoose');
const acquireRoutes = require('./routes/acquireRoutes'); // Importar las rutas que creamos

// Configuración
const PORT = process.env.PORT || 3001; // Puerto 3001 para Acquire
const app = express();

// Middleware para entender JSON
app.use(express.json());

// Conexión a MongoDB
// Docker usará la variable MONGO_URI, Local usará localhost por defecto
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/acquire_db';

console.log(`[ACQUIRE] Intentando conectar a: ${mongoUri}`);

mongoose.connect(mongoUri)
  .then(() => {
      console.log('[MONGODB] Conexión establecida correctamente');
  })
  .catch(err => {
      console.error('[MONGODB] Error de conexión:', err);
  });

// USAR LAS RUTAS
// Esto conecta http://localhost:3001/data con tu controlador
app.use('/', acquireRoutes);

// Arranque del servidor
app.listen(PORT, () => {
    console.log(`[ACQUIRE] Servicio escuchando en http://localhost:${PORT}`);
});