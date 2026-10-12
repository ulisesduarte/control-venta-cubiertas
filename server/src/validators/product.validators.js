import { z } from "zod";

//zod schema es un objeto que define la estructura y las reglas de validacion de los datos de entrada
export const createProductSchema = z.object({
    sku: z.string().trim().min(1),
    brand: z.string().trim().min(1),
    model: z.string().trim().min(1),
    width: z.number().int().positive(),
    aspectRatio: z.number().int().positive(),
    rimSize: z.number().int().positive(),
    type: z.enum(["AUTO","CAMIONETA","CAMION"]),
    costPrice: z.number().nonnegative(),
    salePrice: z.number().nonnegative(),
    stock: z.number().int().nonnegative().default(0),   
    minStock: z.number().int().nonnegative().default(0),
})