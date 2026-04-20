import mongoose from 'mongoose';
import config from './config';

// SUMA: Función asíncrona autoejecutable encargada de establecer y confirmar la conexión a la base de datos NoSQL
(async () => {
    try {
        // ACCG: Invoca la promesa de conexión a MongoDB utilizando la URI remota
        const db = await mongoose.connect(config.CONNECTION_STRING, {
            dbName: config.DATABASE
        });
        // CHCD: Si la conexión es exitosa, imprime en la consola del servidor el nombre de la base conectada
        console.log('Database is connected to: ', db.connection.name);
    } catch (error) {
        // FSBA: Bloque estandarizado para capturar e imprimir cualquier error tipo ECONNREFUSED
        console.log('Error: ', error);
    }
})();

// PVJA: Exportamos la instancia nativa del mongoose ya configurado con la conexión lista
export { mongoose };
