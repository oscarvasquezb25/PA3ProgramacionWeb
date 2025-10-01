const express = require('express');
const router = express.Router();

// Importamos los controladores con los nombres actualizados
const {
    getAllAlumnos,
    createAlumno,
    updateAlumno,
    deleteAlumno
} = require('../controllers/alumno.controller');

// Las rutas ahora usan las funciones importadas correctamente

// GET /api/alumnos - Obtiene todos los alumnos (con paginación y búsqueda)
router.get('/', getAllAlumnos);

// POST /api/alumnos - Crea un nuevo alumno
router.post('/', createAlumno);

// PUT /api/alumnos/:id - Actualiza un alumno existente
router.put('/:id', updateAlumno);

// DELETE /api/alumnos/:id - Elimina un alumno
router.delete('/:id', deleteAlumno);

module.exports = router;