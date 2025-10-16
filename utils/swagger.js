const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

// Opciones de configuración de Swagger
const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API Backend 3 - Aro',
            version: '1.0.0',
            description: 'Documentación de la API del Proyecto Final de Backend 3. Incluye endpoints de Users y Adoption.'
        },
        servers: [
            {
                url: 'http://localhost:3000/api',
                description: 'Servidor de Desarrollo Local'
            }
        ],
        // Definición de Schemas (Modelos de datos)
        components: {
            schemas: {
                // Esquema de Usuario (Necesario para documentar /api/users)
                User: {
                    type: 'object',
                    required: ['firstName', 'lastName', 'email'],
                    properties: {
                        _id: {
                            type: 'string',
                            description: 'ID único del usuario (generado por la BD)'
                        },
                        firstName: {
                            type: 'string',
                            description: 'Nombre del usuario'
                        },
                        lastName: {
                            type: 'string',
                            description: 'Apellido del usuario'
                        },
                        email: {
                            type: 'string',
                            format: 'email',
                            description: 'Correo electrónico único del usuario'
                        }
                    },
                    example: {
                        _id: '60a7d9b2b8f3d60015f6e9c0',
                        firstName: 'Juan',
                        lastName: 'Perez',
                        email: 'juan.perez@example.com'
                    }
                }
            }
        }
    },
    apis: ['./routers/*.js'],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = { swaggerUi, swaggerSpec };