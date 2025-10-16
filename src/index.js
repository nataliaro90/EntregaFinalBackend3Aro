const app = require('./app');

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server corriendo en http://localhost:${PORT}`);
    console.log(`Documentación (Swagger) en http://localhost:${PORT}/api-docs`);
});