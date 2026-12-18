import express from "express";
import cors from "cors";
import prisma from "./config/prisma.js";

import productRoutes from "./routes/product.routes.js"
import customerRoutes from "./routes/customer.routes.js";
import { notFound, errorHandler } from "./middlewares/errorHandler.js";
import saleRoutes from "./routes/sale.routes.js";

const app = express();

//permite que el servidor se comunique con el cliente
app.use(cors());
//permite que el servidor reciba datos en formato JSON
app.use(express.json());

//rutas de productos y clientes
app.use("/api/products", productRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/sales", saleRoutes);

//ruta de prueba para verificar que el servidor esta corriendo
app.get("/health", async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;
        res.json({ status: "ok", db: "connected" })
    } catch (error) {
        console.error("Error en la base de datos:", error.message);
        res.status(503).json({ status: "error", db: "disconnected" });
    }
});

//midleware de manejo de errores
app.use(notFound);
app.use(errorHandler);

export default app;
