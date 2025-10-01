const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { faker } = require('@faker-js/faker');
const Alumno = require('../models/alumno.model');
const connectDB = require('../config/database');

// Cargar variables de entorno
dotenv.config({ path: './.env' });

const carreras = ['Ingeniería de Software', 'Administración de Empresas', 'Psicología', 'Derecho', 'Medicina', 'Arquitectura'];

const populateDB = async () => {
  try {
    console.log('Conectando a la base de datos...');
    await connectDB();
    console.log('Conexión exitosa.');

    console.log('Limpiando la colección de alumnos...');
    await Alumno.deleteMany({});
    console.log('Colección limpia.');

    const cantidad = 10000; // Volvemos a nuestro objetivo de 10,000
    const alumnos = [];

    console.log(`Generando ${cantidad} registros de alumnos...`);
    for (let i = 0; i < cantidad; i++) {
      const nombres = faker.person.firstName();
      const apellidos = faker.person.lastName();

      alumnos.push({
        nombres,
        apellidos,
        // --- LÍNEA CORREGIDA ---
        // Usamos la sintaxis moderna de faker.string.alphanumeric
        codigo_estudiante: faker.string.alphanumeric({ length: 8, casing: 'upper' }),
        email: faker.internet.email({ firstName: nombres, lastName: apellidos }).toLowerCase(),
        carrera: faker.helpers.arrayElement(carreras),
        promedio_ponderado: faker.number.float({ min: 5, max: 19.9, precision: 0.01 })
      });
    }
    console.log('Registros generados.');

    console.log('Insertando registros en la base de datos...');
    await Alumno.insertMany(alumnos);
    console.log(`¡Se insertaron ${cantidad} alumnos exitosamente!`);

  } catch (error) {
    console.error('Error durante la población de la base de datos:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Desconectado de la base de datos.');
  }
};

populateDB();