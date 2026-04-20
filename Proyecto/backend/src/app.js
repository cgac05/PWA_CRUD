import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import config from './config/config';
// ACCG: Se carga la inicialización de Node para arrancar la comunicación con la base de datos de MongoDB
import './config/database.config';

// CHCD: Inicializamos la constante del framework de Express para crear nuestro microservicio HTTP
const app = express();
const api = config.API_URL;
app.set('port', config.PORT);

// FSBA: Middlewares elementales: cors() permite recibir peticiones cruzadas del front-end en el puerto 5173
app.use(cors());
// PVJA: morgan() habilita el registro de todo el tracking de los requerimientos para depurar fácilmente
app.use(morgan('dev'));
// SUMA: Habilitar parseo json() vital para procesar y comprender el cuerpo (body) en POST y PATCh
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// ACCG: Ruta GET fundamental orientativa simulando mensaje de bienvenida DRFIC
app.get('/DrFIC', (req, res) => {
    res.send(
        `<h1>RESTful running in DrFIC</h1> <p> eCommerce: <b>${api}/api-docs</b> for more information.</p>`
    );
});

// FSBA: Engrape de microservicios: aquí enrutamos el endpoint /api/v1 a las lógicas de institutos
import institutesRoutes from './routes/institutes.routes';
app.use('/api/v1', institutesRoutes);

export default app;
