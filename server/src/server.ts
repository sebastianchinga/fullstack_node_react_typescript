import express from "express";
import router from "./router";
import db from "./config/db";
import colors from 'colors';
import morgan from 'morgan'
import cors, { CorsOptions } from 'cors';
import swaggerUi from 'swagger-ui-express'
import swaggerSpec, { swaggerUiOptions } from "./config/swagger";

// Conectar a base de datos
export async function connectDB() {
    try {
        await db.authenticate(); // Autenticar
        await db.sync() // Agregar las nuevas columnas si se van creando
        console.log(colors.blue('Conexion exitosa'));
    } catch (error) {
        console.log(error);
        console.log(colors.red.bold('Hubo un error al conectar'));
    }
}

connectDB()

// Inicializando server
const server = express()

// Leer datos de formulario
server.use(express.json())

// Permitir conexiones
const corsOptions: CorsOptions = {
    origin: function (origin, callback) {
        if (origin === process.env.FRONTEND_URL) {
            callback(null, true);
        } else {
            callback(new Error('Error de cors'))
        }
    }
}

server.use(cors(corsOptions));

server.use('/api/products', router)

server.use(morgan('dev'))

// Docs
server.use('/docs',
    swaggerUi.serve, // Para crear el servidor
    swaggerUi.setup(swaggerSpec, swaggerUiOptions) // Para pasar todos los options
);

export default server;