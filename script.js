// --- ELEMENTOS DEL DOM ---
const alumnosTbody = document.getElementById('alumnos-tbody');
const paginationContainer = document.querySelector('.pagination');
const form = document.getElementById('alumno-form');
const formTitle = document.getElementById('form-title');
const alumnoIdInput = document.getElementById('alumno-id');
const nombresInput = document.getElementById('nombres');
const apellidosInput = document.getElementById('apellidos');
const emailInput = document.getElementById('email');
const codigoEstudianteInput = document.getElementById('codigo_estudiante');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const pageInfo = document.getElementById('page-info');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

// Elementos de búsqueda
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const clearSearchBtn = document.getElementById('clear-search-btn');

let currentPage = 1;
let currentSearchQuery = ''; // Variable para guardar la búsqueda actual
const API_BASE_URL = 'http://localhost:3000/api/alumnos';

// --- FUNCIONES DE LA API ---

async function fetchAlumnos(page, query = '') {
    try {
        const url = new URL(API_BASE_URL);
        url.searchParams.append('page', page);
        if (query) {
            url.searchParams.append('q', query);
        }

        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const result = await response.json();
        renderTable(result.data);
        renderPagination(result.pagination);
    } catch (error) {
        console.error("Error al obtener los alumnos:", error);
        showErrorInTable("Error al cargar los datos. Revisa la consola.");
    }
}

async function addAlumno(alumno) {
    try {
        const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(alumno),
        });
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        await response.json();
        resetForm();
        fetchAlumnos(1, currentSearchQuery);
    } catch (error) {
        console.error("Error al añadir alumno:", error);
        alert("No se pudo crear el alumno.");
    }
}

async function updateAlumno(id, alumno) {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(alumno),
        });
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        await response.json();
        resetForm();
        fetchAlumnos(currentPage, currentSearchQuery);
    } catch (error) {
        console.error("Error al actualizar alumno:", error);
        alert("No se pudo actualizar el alumno.");
    }
}

async function deleteAlumno(id) {
    if (!confirm('¿Estás seguro de que quieres eliminar a este alumno?')) return;
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, { method: 'DELETE' });
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        await response.json();
        fetchAlumnos(currentPage, currentSearchQuery);
    } catch (error) {
        console.error("Error al eliminar alumno:", error);
        alert("No se pudo eliminar el alumno.");
    }
}

// --- FUNCIONES DE RENDERIZADO Y FORMULARIO ---
function renderTable(alumnos) {
    alumnosTbody.innerHTML = '';
    if (!alumnos || alumnos.length === 0) {
        const message = currentSearchQuery ? 'No se encontraron alumnos con ese criterio.' : 'No hay alumnos para mostrar.';
        const emptyRow = `<tr><td colspan="4" style="text-align:center;">${message}</td></tr>`;
        alumnosTbody.innerHTML = emptyRow;
        return;
    }
    alumnos.forEach(alumno => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${alumno.nombres}</td>
            <td>${alumno.apellidos}</td>
            <td>${alumno.email}</td>
            <td>
                <button class="action-btn edit-btn" data-id="${alumno._id}">Editar</button>
                <button class="action-btn delete-btn" data-id="${alumno._id}">Eliminar</button>
            </td>
        `;
        alumnosTbody.appendChild(row);
    });
    document.querySelectorAll('.edit-btn').forEach(button => {
        button.addEventListener('click', (e) => handleEdit(e.target.dataset.id, alumnos));
    });
    document.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', (e) => deleteAlumno(e.target.dataset.id));
    });
}

function renderPagination(pagination) {
    if (!pagination || pagination.totalPages <= 1) {
        paginationContainer.classList.add('hidden');
        return;
    }
    paginationContainer.classList.remove('hidden');
    pageInfo.textContent = `Página ${pagination.currentPage} de ${pagination.totalPages}`;
    currentPage = pagination.currentPage;
    prevBtn.disabled = !pagination.hasPrevPage;
    nextBtn.disabled = !pagination.hasNextPage;
}

function handleEdit(id, alumnos) {
    const alumno = alumnos.find(a => a._id === id);
    if (!alumno) return;
    formTitle.textContent = 'Editar Alumno';
    alumnoIdInput.value = alumno._id;
    nombresInput.value = alumno.nombres;
    apellidosInput.value = alumno.apellidos;
    emailInput.value = alumno.email;
    codigoEstudianteInput.value = alumno.codigo_estudiante;
    submitBtn.textContent = 'Actualizar';
    cancelBtn.classList.remove('hidden');
    window.scrollTo(0, 0);
}

function resetForm() {
    form.reset();
    formTitle.textContent = 'Añadir Nuevo Alumno';
    alumnoIdInput.value = '';
    submitBtn.textContent = 'Guardar';
    cancelBtn.classList.add('hidden');
}

function showErrorInTable(message) {
    alumnosTbody.innerHTML = `<tr><td colspan="4" style="text-align:center; color: red;">${message}</td></tr>`;
}

// --- EVENT LISTENERS ---

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = alumnoIdInput.value;
    const alumnoData = {
        nombres: nombresInput.value,
        apellidos: apellidosInput.value,
        email: emailInput.value,
        codigo_estudiante: codigoEstudianteInput.value,
    };
    if (id) {
        updateAlumno(id, alumnoData);
    } else {
        addAlumno(alumnoData);
    }
});

cancelBtn.addEventListener('click', resetForm);

prevBtn.addEventListener('click', () => {
    if (currentPage > 1) fetchAlumnos(currentPage - 1, currentSearchQuery);
});

nextBtn.addEventListener('click', () => {
    fetchAlumnos(currentPage + 1, currentSearchQuery);
});

searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    currentSearchQuery = query;
    fetchAlumnos(1, currentSearchQuery);
});

searchForm.addEventListener('reset', () => {
    currentSearchQuery = '';
    fetchAlumnos(1, currentSearchQuery);
});

// --- CARGA INICIAL ---
fetchAlumnos(1);