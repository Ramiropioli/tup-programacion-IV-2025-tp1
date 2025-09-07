import express from "express"
const app = express();
const PORT = 3000;

app.use(express.json());

const calculos = [];



app.post('/calcular', (req, res) => {
    const { largo, ancho } = req.body;

    if (!largo || !ancho || typeof largo !== 'number' || typeof ancho !== 'number') {
        return res.status(400).json({success: false, error: 'Debes enviar largo y ancho como números.' });
    }

    const perimetro = 2 * (largo + ancho);
    const superficie = largo * ancho;

    calculos.push({ largo, ancho, perimetro, superficie });

    const tipo = largo === ancho ? 'cuadrado' : 'rectángulo';

    res.json({success: true, data: largo, ancho, perimetro, superficie, tipo });
});


app.get('/calculos', (req, res) => {
    const resultado = calculos.map(calc => {
        const tipo = calc.largo === calc.ancho ? 'cuadrado' : 'rectángulo';
        return { ...calc, tipo };
    });

    res.json({success: true, data:resultado});
});


app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});


