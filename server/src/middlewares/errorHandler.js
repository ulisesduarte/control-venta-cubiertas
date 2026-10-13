import { AppError } from "../utils/AppError.js";

//middleware para manejar errores en la aplicacion
export const notFound = (req, res) => {
    res.status(404).json({ error: "Ruta no encontrada"});
};

//manejo de errores globales
export const errorHandler = (err, req, res, next) => {
    if(err.type === "entity.parse.failed") {
        return res.status(400).json({error: "JSON enviato de forma invalida"});
    }

    if(err.code === "P2002") {
        return res.status(409).json({ error: "Ya existe un registro con ese valor unico"});   
    }

    
    if(err instanceof AppError) {
        return res.status(err.status).json({ error: err.message });
    }

    if (err.code === "P2025") {
        return res.status(404).json({ error: "Registro no encontrado"});
    }

    console.error(err);
    res.status(500).json({ error: "Error interno del servidor"});
};

