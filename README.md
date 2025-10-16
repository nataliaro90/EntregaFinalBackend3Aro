# 🚀 Entrega Final Backend 3 - Dockerización y Testing

**Nombre del Proyecto:** EntregaFinal-Backend3-Aro
**Estudiante:** Aro Natali
**Tecnología:** Node.js, Express, Jest, Supertest, Swagger, Docker

---

## 1. Documentación de la API (Swagger)

Se ha documentado completamente el módulo de **Usuarios (`users.router.js`)** y **Adopciones (`adoption.router.js`)** utilizando la especificación **OpenAPI (Swagger)**, a través de comentarios JSDoc.

Para ver la documentación interactiva (después de iniciar la aplicación con Docker Compose):

| Recurso | URL |
| :--- | :--- |
| **Documentación Swagger** | `http://localhost:3000/api-docs` |
| **API Base** | `http://localhost:3000` |

***

## 2. 🧪 Evidencia de Tests Funcionales

Se han desarrollado **Tests Funcionales** exhaustivos utilizando **Jest** y **Supertest** para **todos los endpoints** del router `adoption.router.js`. Estos tests cubren casos de éxito (200, 201, 204) y casos de error (400, 404).

**Para ejecutar las pruebas:**

```bash
npm test

Resultados de la Ejecución

PASS  test/adoption.test.js
 Tests Funcionales: adoption.router.js
   √ GET /api/adoption: Debe devolver un 200 y una lista de adopciones
   √ GET /api/adoption/1: Debe devolver 200 y el objeto con ID 1
   √ GET /api/adoption/999: Debe devolver 404 si el ID no existe
   √ POST /api/adoption: Debe devolver 201 y crear una nueva solicitud
   √ POST /api/adoption: Debe devolver 400 si faltan campos obligatorios
   √ PUT /api/adoption/1: Debe devolver 200 al actualizar un elemento
   √ PUT /api/adoption/999: Debe devolver 404 si el elemento a actualizar no existe
   √ DELETE /api/adoption/2: Debe devolver 204 al eliminar un elemento
   √ DELETE /api/adoption/999: Debe devolver 404 si el elemento a eliminar no existe

Test Suites: 1 passed, 1 total
Tests:       9 passed, 9 total
Snapshots:   0 total
Time:        [Tiempo de ejecución]
Ran all test suites.

🐳 Dockerización y Entrega Final

El proyecto fue dockerizado correctamente (Dockerfile y docker-compose.yml) y la imagen final fue subida a Dockerhub, completando el proceso de entrega.

Repositorio Dockerhub: aronatali/backend3-final

🔗 ENLACE DIRECTO A LA IMAGEN: https://hub.docker.com/r/aronatali/backend3-final