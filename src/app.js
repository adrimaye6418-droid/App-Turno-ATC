import express from "express";


export const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        status: 'sucess',
        message: 'API del Sitema de Turno y Reservas'
    });
});

const services = [
    {
        id: 1,
        name: 'Equipos',
        duration: 30,
        category: 'ventas',
        available: true
    },
    {
        id: 2,
        name: 'Accesorios',
        duration: 30,
        category: 'ventas',
        available: true
    },
    {
        id: 3,
        name: 'Accesorios',
        duration: 30,
        category: 'reparaciones',
        available: true
    },
    {
        id: 4,
        name: 'Ventas',
        duration: 30,
        category: 'reparaciones',
        available: true
    },
];

app.get('/api/services', (req, res) => {
    res.status(200).json({
        status: 'sucess',
        payload: services
    });
})
