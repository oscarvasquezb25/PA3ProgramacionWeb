const Alumno = require('../models/alumno.model');

// [MODIFICADO] Obtener todos los alumnos con paginación Y BÚSQUEDA
const getAllAlumnos = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const searchQuery = req.query.q || ''; // <-- ¡NUEVO! Capturamos el término de búsqueda

        const skip = (page - 1) * limit;

        // --- ¡NUEVA LÓGICA DE FILTRADO! ---
        let filter = {};
        if (searchQuery) {
            const regex = new RegExp(searchQuery, 'i'); // 'i' para búsqueda case-insensitive
            filter = {
                $or: [
                    { nombres: regex },
                    { apellidos: regex },
                    { email: regex },
                    { codigo_estudiante: regex }
                ]
            };
        }
        // ------------------------------------

        const alumnos = await Alumno.find(filter) // <-- Usamos el filtro
            .sort({ apellidos: 1 })
            .skip(skip)
            .limit(limit);

        const totalDocuments = await Alumno.countDocuments(filter); // <-- Contamos sobre el filtro
        const totalPages = Math.ceil(totalDocuments / limit);

        res.json({
            data: alumnos,
            pagination: {
                totalDocuments,
                totalPages,
                currentPage: page,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Error al obtener los alumnos: " + error.message });
    }
};

// Crear un nuevo alumno
const createAlumno = async (req, res) => {
    const { nombres, apellidos, email, codigo_estudiante } = req.body;
    try {
        const nuevoAlumno = new Alumno({ nombres, apellidos, email, codigo_estudiante });
        await nuevoAlumno.save();
        res.status(201).json(nuevoAlumno);
    } catch (error) {
        res.status(400).json({ message: "Error al crear el alumno: " + error.message });
    }
};

// Actualizar un alumno por ID
const updateAlumno = async (req, res) => {
    try {
        const alumnoActualizado = await Alumno.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!alumnoActualizado) return res.status(404).json({ message: 'Alumno no encontrado' });
        res.json(alumnoActualizado);
    } catch (error) {
        res.status(400).json({ message: "Error al actualizar el alumno: " + error.message });
    }
};

// Eliminar un alumno por ID
const deleteAlumno = async (req, res) => {
    try {
        const alumnoEliminado = await Alumno.findByIdAndDelete(req.params.id);
        if (!alumnoEliminado) return res.status(404).json({ message: 'Alumno no encontrado' });
        res.json({ message: 'Alumno eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar el alumno: " + error.message });
    }
};


module.exports = {
    getAllAlumnos,
    createAlumno,
    updateAlumno,
    deleteAlumno
};