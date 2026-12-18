import { z } from "zod";

const saleItemSchema = z.object({
    productId: z.number().int().positive(),
    quantity: z.number().int().positive(),
});

export const createSaleSchema = z.object({
    customerId: z.number().int().positive().nullish(),
    paymentMethod: z.enum(["EFECTIVO", "TARJETA", "TRANSFERENCIA"]),
    discount: z.number().nonnegative().default(0),
    notes: z.string().trim().min(1).nullish(),
    items: z
    .array(saleItemSchema)
    .min(1, { message: "La venta debe tener al menos un ítem" }),
});