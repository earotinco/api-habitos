const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/api/habitos/configuracion', (req, res) => {
    res.json({
        categorias: [
            { id: 1, nombre: "Salud", icono: "heart.fill" },
            { id: 2, nombre: "Trabajo", icono: "briefcase.fill" },
            { id: 3, nombre: "Ejercicio", icono: "figure.walk" },
            { id: 4, nombre: "Estudio", icono: "book.fill" },
            { id: 5, nombre: "Hogar", icono: "house.fill" }
        ],
        retos_disponibles: [
            { id: 101, titulo: "Cero Azúcar", desc: "Evita bebidas procesadas hoy." },
            { id: 102, titulo: "Lectura Ágil", desc: "Lee 5 páginas de un libro." },
            { id: 103, titulo: "Caminata Express", desc: "Camina 10 min hoy." }
        ]
    });
});

app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));