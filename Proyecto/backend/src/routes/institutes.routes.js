import { Router } from 'express';
// ACCG: Importamos el Modelo para consumir los datos Mongoose directamente en el catálogo
import Institute from '../models/Institute';

// CHCD: Arrancamos el enrutador estándar de Express para asignar rutas HTTP
const router = Router();

// FSBA: Servicio de operación GET - Busca extraer la totalidad de colecciones "Catálogo de Institutos"
router.get('/institutes', async (req, res) => {
    try {
        const institutes = await Institute.find();
        // PVJA: Respondemos a React de forma json empacando todo dentro del container 'data'
        res.json({ success: true, data: institutes });
    } catch (error) {
        // SUMA: Manejo de errores de conexión/servidor disparando Status HTTP 500
        res.status(500).json({ success: false, message: error.message });
    }
});

// ACCG: Servicio de operación POST - Extrae los objetos del Frontend e intenta inyectarlos a un nuevo documento
router.post('/institutes', async (req, res) => {
    try {
        // CHCD: Se amarra lo guardado en el req.body al esquema de datos
        const newInst = new Institute(req.body);
        const saved = await newInst.save();
        res.status(201).json({ success: true, data: saved });
    } catch (error) {
        // FSBA: Estatus HTTP 400 indica un posible error de semántica (Bad Request)
        res.status(400).json({ success: false, message: error.message });
    }
});

// PVJA: Servicio de operación PATCH - Encuentra un registro por _id y sobreescribe únicamente sus cambios
router.patch('/institutes/:id', async (req, res) => {
    try {
        // SUMA: Usamos { new: true } indicando que queremos que el documento devuelto ya traiga las modificaciones frescas
        const updated = await Institute.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json({ success: true, data: updated });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// ACCG: Servicio de operación DELETE - Desvincula y destruye el registro _id específico sin retorno de datos profundos
router.delete('/institutes/:id', async (req, res) => {
    try {
        await Institute.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Deleted' });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

export default router;
