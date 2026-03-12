//const {loadEnvFile} = require('node:process');                    //importo los procesos de node para poder utilizar las variables de entorno de nuestro archivo .env y lo asigno a una funcion llamada loadenfile
//loadEnvFile();                                                    //ejecuto la lectura del archivo .env
import { loadEnvFile } from 'node:process';
loadEnvFile('../.env');
//console.log(process.env.serverroutercontrollerverboserrorsvariablesentorno1_port);
export const miPuerto = process.env.serverroutercontrollerverboserrorsvariablesentorno1_port || 3000;                               //asigno el puerto extraido a la const mipuerto Y SINO SE LOGRA LEER EL PUERTO DEL ARCHIVO .ENV ENTONCES LE ASIGNA EL PUERTO 3000
export const midb_host = process.env.serverroutercontrollerverboserrorsvariablesentorno1_DB_HOST || localhost;
export const midb_user = process.env.serverroutercontrollerverboserrorsvariablesentorno1_DB_USER || root;
export const midb_password = process.env.serverroutercontrollerverboserrorsvariablesentorno1_DB_PASSWORD || root;
export const midb_database = process.env.serverroutercontrollerverboserrorsvariablesentorno1_DB_DATABASE;


console.log(miPuerto);
console.log(midb_host);
console.log(midb_user);
console.log(midb_password);
console.log(midb_database);
