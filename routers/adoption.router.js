const express = require('express');
const router = express.Router();

// SIMULACIÓN DE DATOS
const adoptions = [
    { id: 1, pet: 'Firulais', type: 'Dog', status: 'Available' },
    { id: 2, pet: 'Mishi', type: 'Cat', status: 'Pending' },
];

// ------------------------------------------------------------------
// ENDPOINTS A SER TESTEADOS
// ------------------------------------------------------------------

// 1. GET /api/adoption - Obtener todos
router.get('/', (req, res) => {
    res.status(200).json(adoptions);
});

// 2. GET /api/adoption/:id - Obtener por ID
router.get('/:id', (req, res) => {
    const adoption = adoptions.find(a => a.id == req.params.id);
    if (!adoption) {
        return res.status(404).json({ message: 'Mascota no encontrada en adopción' });
    }
    res.status(200).json(adoption);
});

// 3. POST /api/adoption - Crear nueva solicitud
router.post('/', (req, res) => {
    const { pet, type } = req.body;
    if (!pet || !type) {
        return res.status(400).json({ message: 'Faltan campos: pet y type son obligatorios.' });
    }
    const newAdoption = { id: Date.now(), pet, type, status: 'Available' };
    adoptions.push(newAdoption);
    res.status(201).json(newAdoption);
});

// 4. PUT /api/adoption/:id - Actualizar solicitud
router.put('/:id', (req, res) => {
    if (req.params.id == 999) { // Simulación de error de ID
        return res.status(404).json({ message: 'Solicitud no encontrada para actualizar' });
    }
    const updatedAdoption = { id: req.params.id, ...req.body, status: 'Completed' };
    res.status(200).json(updatedAdoption);
});

// 5. DELETE /api/adoption/:id - Eliminar solicitud
router.delete('/:id', (req, res) => {
    if (req.params.id == 999) { // Simulación de error de ID
        return res.status(404).json({ message: 'Solicitud no encontrada para eliminar' });
    }
    res.status(204).send(); // 204 No Content
});

module.exports = router;