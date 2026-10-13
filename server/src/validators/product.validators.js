import { z } from "zod";

//un objeto que define la estructura y las reglas de validacion de los datos de entrada
export const  baseFields = {
    sku: z.string().trim().min(1),
    brand: z.string().trim().min(1),
    model: z.string().trim().min(1),
    width: z.number().int().positive(),
    aspectRatio: z.number().int().positive(),
    rimSize: z.number().int().positive(),
    type: z.enum(["AUTO","CAMIONETA","CAMION"]),
    costPrice: z.number().nonnegative(),
    salePrice: z.number().nonnegative(),
}

//zod schema para crear un producto, hereda los campos base y agrega stock y minStock
export const createProductSchema = z.object({
    ...baseFields,
    stock: z.number().int().nonnegative().default(0),
    minStock: z.number().int().nonnegative().default(0),
})

//zod schema para actualizar un producto, hereda los campos base y agrega minStock, todos los campos son opcionales y se valida que al menos uno este presente
export const updateProductSchema = z.object({
    ...baseFields,
    minStock: z.number().int().nonnegative(),
})
    .partial()
    .refine((data) => Object.keys(data).length > 0, {
        message: "Envía al menos un campo para modificar",
})
