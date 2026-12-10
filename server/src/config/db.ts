import { Sequelize } from "sequelize-typescript";
import dotenv from 'dotenv'; // Importamos

dotenv.config(); // Abrimos la config

const db = new Sequelize(process.env.DATABASE_URL, { // Usamos la variable de entorno
    dialectOptions: {
        ssl: {
            require: true
        }
    },
    // Le decimos que lea los modelos del directorio
    models: [__dirname + '/../models/**/*.ts'],
    logging: false
})

export default db;