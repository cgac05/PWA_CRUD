// AGU: Configuración de la aplicación, carga de variables de entorno y exportación de la configuración
import dotenv from 'dotenv';

//AGU: Carga las variables de entorno desde el archivo .env
dotenv.config();

//AGU: Exporta un objeto de configuración con las variables necesarias para la aplicación
export default {
    HOST: process.env.HOST || 'localhost',
    PORT: process.env.PORT || 3000,
    API_URL: process.env.API_URL || '/api/v1',
    CONNECTION_STRING: process.env.CONNECTION_STRING || 'mongodb://cadacorteshi_db_user:ZycmGIiwkmeUqndN@ac-8sh2xob-shard-00-00.f4knrqs.mongodb.net:27017,ac-8sh2xob-shard-00-01.f4knrqs.mongodb.net:27017,ac-8sh2xob-shard-00-02.f4knrqs.mongodb.net:27017/instituto?ssl=true&authSource=admin',
    DATABASE: process.env.DATABASE || 'instituto',
    DB_PASSWORD: process.env.DB_PASSWORD || 'ZycmGIiwkmeUqndN',
    DB_USER: process.env.DB_USER || 'cadacorteshi_db_user',
}
