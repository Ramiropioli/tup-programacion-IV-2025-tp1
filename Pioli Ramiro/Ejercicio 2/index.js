import express from "express"
const app = express();
const PORT = 4000;

app.use(express.json());

const alumnos = []; 


app.post('/alumnos', (req, res) => {
    const { nombre, nota1, nota2, nota3 } = req.body;

    if (!nombre || typeof nota1 !== 'number' || typeof nota2 !== 'number' || typeof nota3 !== 'number') {
        return res.status(400).json({success: false, message: 'Faltan datos o notas inválidas.' });
    }

    
    const existe = alumnos.find(a => a.nombre.toLowerCase() === nombre.toLowerCase());
    if (existe) {
        return res.status(400).json({success: false, message: 'El alumno ya existe.' });
    }

    const promedio= (nota1 + nota2 + nota3) / 3;
    alumnos.push({ nombre, nota1, nota2, nota3, promedio });
    res.json({ mensaje: 'Alumno agregado correctamente.' });
});


app.get('/alumnos', (req, res) => {
    res.json({success: true, data: alumnos});
});


app.get('/alumnos/:nombre', (req, res) => {
    const nombreBuscado = req.params.nombre.toLowerCase();
    const alumno = alumnos.find(a => a.nombre.toLowerCase() === nombreBuscado);

    if (!alumno) {
        return res.status(404).json({success: false, message: 'Alumno no encontrado.' });
    }

    const promedio = (alumno.nota1 + alumno.nota2 + alumno.nota3) / 3;
    let estado = '';

    if (promedio < 6) estado = 'reprobado';
    else if (promedio < 8) estado = 'aprobado';
    else estado = 'promocionado';

    res.json({ success: true, data: {
        nombre: alumno.nombre,
        notas: [alumno.nota1, alumno.nota2, alumno.nota3],
        promedio: promedio.toFixed(2),
        estado
    }
    });
});


app.put('/alumnos/:nombre', (req, res) => {
    const nombreBuscado = req.params.nombre.toLowerCase();
    const { nombre, nota1, nota2, nota3 } = req.body;

    const index = alumnos.findIndex(a => a.nombre.toLowerCase() === nombreBuscado);
    if (index === -1) {
        return res.status(404).json({success: false, message: 'Alumno no encontrado.' });
    }

    
    if (nombre && nombre.toLowerCase() !== nombreBuscado) {
        const existe = alumnos.find(a => a.nombre.toLowerCase() === nombre.toLowerCase());
        if (existe) {
            return res.status(400).json({success: false, message: 'Ya existe un alumno con ese nuevo nombre.' });
        }
    }

    
const alumnoActual = alumnos[index];


const alumnoModificado = {
    nombre: nombre || alumnoActual.nombre,
    nota1: (typeof nota1 === 'number') ? nota1 : alumnoActual.nota1,
    nota2: (typeof nota2 === 'number') ? nota2 : alumnoActual.nota2,
    nota3: (typeof nota3 === 'number') ? nota3 : alumnoActual.nota3
};


alumnos[index] = alumnoModificado;

res.json({succes: true, data: alumnoModificado
});
})


app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
