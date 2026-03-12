import app from './app.js';
import {miPuerto} from './config.js';

app.listen(miPuerto);
console.log('servidor corriendo en el puerto', miPuerto);