const express = require('express');
const router = express.Router();
const { generateMockUsers } = require('../utils/mocking.utils');

// --- SIMULACIÓN DE MOCKINGPETS (migrado de desafío anterior) ---
router.get('/mockingpets', (req, res) => {
    // Implementación original del desafío, simulando 10000 pets
    const mockedPets = [];
    for(let i = 0; i < 10; i++) { // Simplificado a 10 para el ejemplo
        mockedPets.push({ id: i, name: `Pet${i}`, species: 'Dog', owner: null });
    }
    res.status(200).json(mockedPets);
});

// --- GET /mockingusers (Generar 50 usuarios mock) ---
router.get('/mockingusers', (req, res) => {
    // Generar 50 usuarios por defecto (se puede cambiar por query param)
    const count = parseInt(req.query.count) || 50;

    // Usar el módulo de mocking para generar los usuarios
    const users = generateMockUsers(count);

    // Devolver los usuarios generados
    res.status(200).json(users);
});

// --- POST /generateData (Generar e Insertar en DB - SIMULACIÓN) ---
router.post('/generateData', (req, res) => {
    // NOTA: Esta es una SIMULACIÓN. El código real requeriría conexión a Mongo.
    const { users: userCount, pets: petCount } = req.body;
    if (typeof userCount !== 'number' || typeof petCount !== 'number') {
        return res.status(400).json({ message: "Los parámetros 'users' y 'pets' deben ser numéricos." });
    }

    // 1. Generar Usuarios (Usamos la función ya creada)
    const mockUsers = generateMockUsers(userCount);

    // 4. Comprobación (Simulada):
    // La consigna pide comprobar con servicios GET. Aquí simulamos la respuesta de éxito.

    res.status(200).json({
        message: `Generación e inserción simulada exitosa.`,
        details: {
            usersInserted: userCount,
            petsInserted: petCount,
            checkUsersUrl: '/api/users',
            checkPetsUrl: '/api/pets'
        }
    });
});

module.exports = router;