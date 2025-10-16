const request = require('supertest');
const app = require('../src/app');

// Bloque de tests para el router de adopción
describe('Tests Funcionales: adoption.router.js', () => {

    // 1. GET /api/adoption (Éxito)
    it('GET /api/adoption: Debe devolver un 200 y una lista de adopciones', async () => {
        const response = await request(app).get('/api/adoption');

        // Criterios de Éxito
        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBeGreaterThan(0); // Verifica que la lista no esté vacía
    });

    // 2. GET /api/adoption/:id (Éxito y Error)
    it('GET /api/adoption/1: Debe devolver 200 y el objeto con ID 1', async () => {
        const response = await request(app).get('/api/adoption/1');
        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty('id', 1);
    });

    it('GET /api/adoption/999: Debe devolver 404 si el ID no existe', async () => {
        const response = await request(app).get('/api/adoption/999');
        // Caso de Error
        expect(response.statusCode).toBe(404);
        expect(response.body).toHaveProperty('message', 'Mascota no encontrada en adopción');
    });

    // 3. POST /api/adoption (Éxito y Error)
    it('POST /api/adoption: Debe devolver 201 y crear una nueva solicitud', async () => {
        const newAdoption = { pet: 'Rocky', type: 'Rabbit' };
        const response = await request(app)
            .post('/api/adoption')
            .send(newAdoption);

        // Caso de Éxito (Creación)
        expect(response.statusCode).toBe(201);
        expect(response.body).toHaveProperty('pet', 'Rocky');
        expect(response.body).toHaveProperty('id');
    });

    it('POST /api/adoption: Debe devolver 400 si faltan campos obligatorios', async () => {
        const incompleteAdoption = { pet: 'Snoopy' };
        const response = await request(app)
            .post('/api/adoption')
            .send(incompleteAdoption);

        // Caso de Error
        expect(response.statusCode).toBe(400);
        expect(response.body).toHaveProperty('message');
    });

    // 4. PUT /api/adoption/:id (Éxito y Error)
    it('PUT /api/adoption/1: Debe devolver 200 al actualizar un elemento', async () => {
        const updateData = { status: 'Adopted' };
        const response = await request(app)
            .put('/api/adoption/1')
            .send(updateData);

        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty('status', 'Completed');
    });

    it('PUT /api/adoption/999: Debe devolver 404 si el elemento a actualizar no existe', async () => {
        const response = await request(app)
            .put('/api/adoption/999')
            .send({ status: 'Adopted' });

        // Caso de Error
        expect(response.statusCode).toBe(404);
    });

    // 5. DELETE /api/adoption/:id (Éxito y Error)
    it('DELETE /api/adoption/2: Debe devolver 204 al eliminar un elemento', async () => {
        const response = await request(app).delete('/api/adoption/2');

        // 204 es el código estándar para DELETE exitoso sin contenido de respuesta
        expect(response.statusCode).toBe(204);
    });

    it('DELETE /api/adoption/999: Debe devolver 404 si el elemento a eliminar no existe', async () => {
        const response = await request(app).delete('/api/adoption/999');

        // Caso de Error
        expect(response.statusCode).toBe(404);
    });
});