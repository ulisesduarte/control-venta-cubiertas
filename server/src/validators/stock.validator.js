import { z } from "zod";

//crea un ingreso de stock
export const createIngressSchema = z.object({
    quantity: z.number().int().positive(),
    unitCost: z.number().nonnegative(),
    reason: z.string().trim().min(1).optional(),
});

//crea un egreso de stock
export const createAdjustmentSchema = z.object({
    quantity: z
    .number()
    .int()
    .refine((n) => n !== 0, { message: "La cantidad no puede ser 0" }),
    reason: z.string().trim().min(1),
});