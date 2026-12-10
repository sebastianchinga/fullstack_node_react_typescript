import {exit} from 'node:process'; // importamos de node
import db from '../config/db'; // importamos la conexion

const clearDB = async () => {
    try {
        await db.sync({force: true});
        console.log('Datos eliminados correctamente');
        // 0: significa que finalizo sin errores
        exit(0);
    } catch (error) {
        console.log(error);
        // 1: significa que finalizo con errores
        exit(1)
    }
}
if (process.argv[2] === '--clear') {
    clearDB()
}