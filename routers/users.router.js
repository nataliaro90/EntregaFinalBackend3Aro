const express = require('express');
const router = express.Router();

// ------------------------------------------------------------------
// DOCUMENTACIÓN SWAGGER PARA EL MÓDULO "USERS"
// ------------------------------------------------------------------

/**
 * @swagger
 * tags:
 * name: Users
 * description: Módulo de gestión de Usuarios
 */

/**
 * @swagger
 * /api/users:
 * get:
 * summary: Obtiene la lista de todos los usuarios
 * tags: [Users]
 * responses:
 * 200:
 * description: Lista de usuarios obtenida con éxito.
 * content:
 * application/json:
 * schema:
 * type: array
 * items:
 * $ref: '#/components/schemas/User'
 * 500:
 * description: Error interno del servidor.
 */
router.get('/', (req, res) => {
    // Simulación: devolver una lista de usuarios
    const users = [
        { _id: '1', firstName: 'Juan', lastName: 'Perez', email: 'juan@test.com' },
        { _id: '2', firstName: 'Ana', lastName: 'Gomez', email: 'ana@test.com' },
    ];
    res.status(200).json(users);
});

/**
 * @swagger
 * /api/users:
 * post:
 * summary: Crea un nuevo usuario
 * tags: [Users]
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/User'
 * example:
 * firstName: 'Carlos'
 * lastName: 'Guzman'
 * email: 'carlos@test.com'
 * responses:
 * 201:
 * description: Usuario creado con éxito.
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/User'
 * 400:
 * description: Datos de entrada inválidos.
 */
router.post('/', (req, res) => {
    // Simulación: crear un nuevo usuario
    if (!req.body.firstName || !req.body.email) {
        return res.status(400).json({ message: 'Faltan datos requeridos (firstName, email)' });
    }
    const newUser = { _id: '99', ...req.body };
    res.status(201).json(newUser);
});

/**
 * @swagger
 * /api/users/{id}:
 * put:
 * summary: Actualiza un usuario existente
 * tags: [Users]
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema:
 * type: string
 * description: ID del usuario a actualizar
 * requestBody:
 * required: true
 * content:
 * application/json:
 * schema:
 * $ref: '#/components/schemas/User'
 * responses:
 * 200:
 * description: Usuario actualizado con éxito.
 * 404:
 * description: Usuario no encontrado.
 */
router.put('/:id', (req, res) => {
    // Simulación: actualizar usuario
    if (req.params.id === '404') {
        return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    res.status(200).json({ message: `Usuario ${req.params.id} actualizado` });
});

/**
 * @swagger
 * /api/users/{id}:
 * delete:
 * summary: Elimina un usuario por ID
 * tags: [Users]
 * parameters:
 * - in: path
 * name: id
 * required: true
 * schema:
 * type: string
 * description: ID del usuario a eliminar
 * responses:
 * 204:
 * description: Usuario eliminado con éxito (No Content).
 * 404:
 * description: Usuario no encontrado.
 */
router.delete('/:id', (req, res) => {
    // Simulación: eliminar usuario
    if (req.params.id === '404') {
        return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    res.status(204).send(); // 204 No Content es el código estándar para eliminación exitosa
});

module.exports = router;
