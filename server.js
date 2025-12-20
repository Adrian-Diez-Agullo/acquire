// server.js - Servicio ACQUIRE
require('dotenv').config(); 

const express = require('express');
const mongoose = require('mongoose');
const acquireRoutes = require('./routes/acquireRoutes'); 


const PORT = process.env.PORT || 3001; 
const app = express();


app.use(express.json());



const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/acquire_db';

console.log(`[ACQUIRE] Intentando conectar a: ${mongoUri}`);

mongoose.connect(mongoUri)
  .then(() => {
      console.log('[MONGODB] Conexión establecida correctamente');
  })
  .catch(err => {
      console.error('[MONGODB] Error de conexión:', err);
  });


app.use('/', acquireRoutes);


app.listen(PORT, () => {
    console.log(`[ACQUIRE] Servicio escuchando en http://localhost:${PORT}`);
});