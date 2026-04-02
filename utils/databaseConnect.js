
// databaseConnect.js
const { Sequelize } = require('sequelize');
const sequelize = new Sequelize('playersdb', 'root', '0323', {
    host: 'localhost',
    dialect: 'mysql'
});

(async () => {
    try {
        await sequelize.authenticate();
        console.log("Database connected successfully");
    } catch (error) {
        console.error(error.message);
    }
})();

module.exports = sequelize;


