const bcrypt = require('bcrypt');

// Contraseña "coder123" encriptada
const HASHED_PASSWORD = bcrypt.hashSync('coder123', 10);

// Genera un usuario individual con formato Mongo
const generateMockUser = (index) => {
    const role = index % 2 === 0 ? 'user' : 'admin';

    return {
        _id: `mockId-${index}`,
        firstName: `MockUser${index}`,
        lastName: `Apellido${index}`,
        email: `mockuser${index}@test.com`,
        password: HASHED_PASSWORD,
        role: role,
        pets: [],
        age: 25 + (index % 10)
    };
};

// Genera un array de 'count' usuarios
const generateMockUsers = (count) => {
    const users = [];
    for (let i = 1; i <= count; i++) {
        users.push(generateMockUser(i));
    }
    return users;
};

module.exports = {
    generateMockUsers,
};