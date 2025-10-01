const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('>>> Conexión a MongoDB establecida exitosamente.');
  } catch (error) {
    console.error('Error al conectar con MongoDB:', error.message);
    process.exit(1); // Detiene la aplicación si no se puede conectar a la BBDD
  }
};

module.exports = connectDB;
