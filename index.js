const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./src/config/database');
const cors = require('cors'); // <--- 1. IMPORTAR CORS
const alumnoRoutes = require('./src/routes/alumno.routes');

// Cargar variables de entorno
dotenv.config();

// Conectar a la base de datos
connectDB();

const app = express();

// Middleware para parsear JSON
app.use(express.json());
app.use(cors()); // <--- 2. USAR CORS ANTES DE LAS RUTAS

// Rutas de la API
app.use('/api/alumnos', alumnoRoutes);

app.get('/', (req, res) => {
  res.send('API de Inventario de Alumnos funcionando correctamente.');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});