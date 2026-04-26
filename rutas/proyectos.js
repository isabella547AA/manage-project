const express = require('express');
const router = express.Router();

//Lista de proyectos
let proyectos = [];

//funcion crear proyectos
function crearProyecto(nombre, descripcion) {
    const nuevo = {
        id: proyectos.length + 1,
        nombre,
        descripcion,
        estado: "En progreso"
    };

    proyectos.push(nuevo);

    return {
        mensaje: `Proyecto "${nombre}" creado correctamente`
    };
}

// Ruta POST
router.post('/', (req, res) => {
const { nombre, descripcion } = req.body;
const resultado = crearProyecto(nombre, descripcion);
res.json(resultado);
});

// Ruta GET
router.get('/', (req, res) => {
    res.json(proyectos);
});
module.exports = router;
