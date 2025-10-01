const mongoose = require('mongoose');

const alumnoSchema = new mongoose.Schema({
  nombres: {
    type: String,
    required: [true, 'El nombre es obligatorio.'],
    trim: true
  },
  apellidos: {
    type: String,
    required: [true, 'El apellido es obligatorio.'],
    trim: true
  },
  codigo_estudiante: {
    type: String,
    required: [true, 'El código de estudiante es obligatorio.'],
    unique: true,
    trim: true
  },
  email: {
    type: String,
    required: [true, 'El email es obligatorio.'],
    unique: true,
    trim: true,
    lowercase: true
  },
  carrera: {
    type: String,
    required: [true, 'La carrera es obligatoria.']
  },
  fecha_ingreso: {
    type: Date,
    default: Date.now
  },
  promedio_ponderado: {
      type: Number,
      min: 0,
      max: 20
  }
}, {
  timestamps: true // Añade createdAt y updatedAt automáticamente
});

// Creamos un índice compuesto de ejemplo que podría ser útil.
// Lo analizaremos más adelante.
alumnoSchema.index({ carrera: 1, apellidos: 1 });

const Alumno = mongoose.model('Alumno', alumnoSchema);

module.exports = Alumno;
