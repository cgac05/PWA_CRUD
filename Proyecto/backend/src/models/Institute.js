import mongoose from 'mongoose';

// ACCG: Definición general del esquema (estructura abstracta requerida) para la colección de MongoDB
const instituteSchema = new mongoose.Schema({
    // CHCD: Llave primaria (OK - Object Key) requerida como identificador interno del instituto
    IdInstitutoOK: { type: String, required: true },
    // FSBA: Llave foránea o de negocio (BK - Business Key) y campos secundarios del objeto
    IdInstitutoBK: { type: String },
    DesInstituto: { type: String, required: true },
    Alias: { type: String },
    Matriz: { type: String },
    IdTipoGiroOK: { type: String },
    IdInstitutoSupOK: { type: String },
    // PVJA: Configuración de arreglo contenedor para albergar un subdocumento (una relación de muchos anidada)
    cat_institutos_sucursales: [{ type: Object }],
    // SUMA: Configuración de objeto literal anidado para un solo subdocumento de detalles (auditoría)
    detail_row: { type: Object }
    // ACCG: Instanciar "strict" en falso previene que documentos dinámicos sean denegados a la inserción aunque no encajen perfecto
}, { strict: false });

// CHCD: Conversión y exportación de este esquema en un Modelo real utilizable para realizar consultas en backend
export default mongoose.model('cat_institutos', instituteSchema);
