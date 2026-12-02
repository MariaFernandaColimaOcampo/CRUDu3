import { Router } from "express";

//a ese router l vamos a agregar todas las rutas de la app
const tareasRouter = Router(); // Router router = new Router();
//  //en java se hace asi, pero en js se hace asi

const tareas = [
    {
        id: 1,
        nombre: "Tarea 1",
        completada: false
    }
]

let siguienteId = 2

//SERVICIOS
//RECIBE LOS PARAMETROS DE LA RUTA DE SERVICIO QUE VAMOOS A OCUPAR, EN ESTE CSO LA BASE Y EL CALLBACK UNA UCNION FLECHA QUE RECIBE EL REQUEST Y EL RESPONSE, Y EN ESE CALLBACK VAMOS A ENVIAR UN MENSAJE DE RESPUESTA
tareasRouter.get("/", (req, res) => {
    //confgurar las respuestas de la api
      res.status(200).json(tareas)  //RES ES DE RESPONSE, Y CON EL METODO SEND LE ESTAMOS ENVIANDO UN MENSAJE DE RESPUESTA AL CLIENTE QUE HIZO LA PETICION
  //  res.send("Hola mundo desde la ruta de tareas") //RES ES DE RESPONSE, Y CON EL METODO SEND LE ESTAMOS ENVIANDO UN MENSAJE DE RESPUESTA AL CLIENTE QUE HIZO LA PETICION
});


tareasRouter.get("/:id", (req, res) => {
        const id = Number(req.params.id)

        if (Number.isNaN(id)) {
            res.status(400).json({ error: "El id debe ser un número válido" })
            return
        }

        const tarea = tareas.find(tarea => tarea.id === id)

        if (!tarea) {
          res.status(404).json({ error: "Tarea no encontrada" })
           return
         }

res.status(200).json(tarea)
})


tareasRouter.post("/", (req, res) => {
        const { nombre } = req.body ?? {}

        if (typeof nombre !== "string" || nombre.trim() === "") {
            res.status(400).json({ error: "El nombre es requerido" })
            return
        }

        const nuevaTarea = {
            id: siguienteId,
            nombre: nombre.trim(),
            completada: false
        }

        siguienteId = siguienteId + 1

        tareas.push(nuevaTarea)

res.status(201).json(nuevaTarea)
})


// logica de negocio de nuestro servicio
tareasRouter.patch("/:id", (req, res) => {
        //req.params.id //recibir datos por parametros de la url
        const id = Number(req.params.id) //parseInt o Number es para convertir el id de string a numero
        const { nombre, completada } = req.body ?? {} //sacar datos del objeto en constantes independientes para recibir datos por el body
        console.log (id, nombre, completada) //imprimir en consola los datos recibidos por parametros de la url y por el body

        if (Number.isNaN(id)) {
            res.status(400).json({ error: "El id debe ser un número válido" }) //vamos a devolver jsons
            return
        }

        if (typeof nombre !== "string" || nombre.trim() === "") { //trim es para quitar los espacios en blanco al inicio y al final de la cadena de texto
            res.status(400).json({ error: "El nombre es requerido" })
            return
        }

        if (typeof completada !== "boolean") {
            res.status(400).json({ error: "El estado de completada debe ser booleano" })
            return
        }

        const tarea = tareas.find (tarea => tarea.id === parseInt (id)) //busca un elemento en base a esa condicin

        if (!tarea) {
          res.status(404).json({ error: "Tarea no encontrada" })
           return
         }

//actualizar
tarea.nombre = nombre.trim()
tarea.completada = completada

res.status(200).json(tarea) //devolvemos la tarea actualizada en formato json
}) //recibir datos por parametros de la url


tareasRouter.delete("/:id", (req, res) => {
        const id = Number(req.params.id)

        if (Number.isNaN(id)) {
            res.status(400).json({ error: "El id debe ser un número válido" })
            return
        }

        const tarea = tareas.find(tarea => tarea.id === id)

        if (!tarea) {
          res.status(404).json({ error: "Tarea no encontrada" })
           return
         }

        tareas.splice(tareas.indexOf(tarea), 1)

res.status(200).json(tarea)
})


export default tareasRouter; //es para exportar la constante del router y poder usarlo en otro archivo, en este caso en app.js