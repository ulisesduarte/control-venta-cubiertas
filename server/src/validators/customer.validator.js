import { z } from "zod";

const optionalText = z.string().trim().min(1).nullish();

const baseFields = {
    name: z.string().trim().min(3),
    documentId: optionalText,
    phone: optionalText,
    email: z.email().nullish(),
    adress: optionalText,
}

const customerType = z.enum(["PARTICULAR", "GOMERIA", "FLOTA"]);

// el tipo de cliente
export const createCustomerSchema = z.object({
    ...baseFields,
    type: customerType.default("PARTICULAR"),
})

//modificando el tipo de cliente
export const updateCustomerSchema = z
    .object({
    ...baseFields,
    type: customerType,
    active: z.boolean(),
    })
    .partial()
    .refine((data) => Object.keys(data).length > 0, {
    message: "Envía al menos un campo para modificar",
    });



