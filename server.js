const express = require('express');
const cors = require ('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.get('/', (req, res) => {
res.send("Servidor ManageProject Activo")
});
// Importamos rutas
const proyectosRouter = require('./rutas/proyectos');
app.use('/proyectos', proyectosRouter);
// Servidor corriendo
app.listen(PORT, () => {
console.log(`Servidor escuchando en el puerto ${PORT}`);
});


