import express from "express";
import cors from "cors";
import prisma from "./config/prisma.js";

import productRoutes from "./routes/product.routes.js"


const app = express();

//permite que el servidor se comunique con el cliente
app.use(cors());
//permite que el servidor reciba datos en formato JSON
app.use(express.json());


app.use("/api/products", productRoutes);
//ruta de prueba

app.get("/health", async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;
        res.json({ status: "ok", db: "connected" })
    } catch (error) {
        console.error("Error en la base de datos:", error.message);
        res.status(503).json({ status: "error", db: "disconnected" });
    }
});

export default app;
