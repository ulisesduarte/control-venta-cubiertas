import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client.ts";

// Configuración de Prisma con PostgreSQL
const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
});

// Inicializa el cliente de Prisma con el adaptador de PostgreSQL
const prisma = new PrismaClient({ adapter});
export default prisma;