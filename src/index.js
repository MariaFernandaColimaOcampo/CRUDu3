//console.log("Hola Mundo");

//npm install express (instalar frame work )
//creamos nuestro comando de dev (iniciar proyecto)
//type: commonjs (para modificar el tipo de importacion)
//src /index.js (creamos la carpeta src y el archivo index.js)

import app from "./app.js"; //importamos la configuracion del servidor desde el archivo app.js
//import { PORT } from "./config.js"; //importamos la configuracion del puerto 
// desde el archivo config.js     
import "dotenv/config"; 
//importamos la configuracion de dotenv para poder usar variables de entorno
app.listen(process.env.PORT,() => {  //iniciamos el servidor en el puerto configurado
    console.log("Servidor corriendo en el puerto ");
});