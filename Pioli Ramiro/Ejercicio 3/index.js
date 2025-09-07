import express from "express"
const app = express();
const PORT = 5000;

app.use(express.json());

const tareas = []; 


app.post('/tareas', (req, res) => {
    const { nombre, completada } = req.body;

    if (!nombre || typeof completada !== 'boolean') {
        return res.status(400).json({success: false, message: 'Debes enviar nombre y si está completada (true/false)' });
    }

    const existe = tareas.find(t => t.nombre.toLowerCase() === nombre.toLowerCase());
    if (existe) {
        return res.status(400).json({succes: false, message: 'Ya existe una tarea con ese nombre.' });
    }

    const nuevaTarea = {
        nombre,
        completada
    }
    tareas.push(nuevaTarea);
    res.json({success: true, data: nuevaTarea });
});

app.get('/tareas', (req, res) => {
    const { completadas } = req.query;

    if (completadas === 'true') {
        const filtradas = tareas.filter(t => t.completada);
        return res.json({success: true, data: filtradas});
    }

    if (completadas === 'false') {
        const filtradas = tareas.filter(t => !t.completada);
        return res.json({success: true, data: filtradas});
    }

    res.json(tareas); 
});



app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
