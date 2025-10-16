const express = require('express');
const bodyParser = require('body-parser');

// Importar configuración de Swagger
const { swaggerUi, swaggerSpec } = require('../utils/swagger.js');

// Importar Routers
const usersRouter = require('../routers/users.router');
const adoptionRouter = require('../routers/adoption.router');
const mocksRouter = require('../routers/mocks.router'); // <--- NUEVA RUTA DE MOCKS

const app = express();

// Middlewares
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ------------------------------------------------------------------
// RUTAS PRINCIPALES DEL PROYECTO
// ------------------------------------------------------------------

// Rutas de la entrega final
app.use('/api/users', usersRouter);
app.use('/api/adoption', adoptionRouter);

// Ruta de la pre-entrega de Mocking
app.use('/api/mocks', mocksRouter);

// ------------------------------------------------------------------
// RUTA DE DOCUMENTACIÓN (SWAGGER)
// ------------------------------------------------------------------

// La documentación de Swagger estará disponible en /api-docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Exportar la aplicación para ser usada por 'index.js' y 'supertest' (tests)
module.exports = app;