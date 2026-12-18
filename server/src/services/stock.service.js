import prisma from "../config/prisma.js";
import { AppError } from "../utils/AppError.js";
import { Prisma } from "../../generated/prisma/client.ts";

//funcion auxiliar para bloquear el producto
const lockProduct = async (tx, productId) => {
    await tx.$queryRaw`SELECT id FROM "Product" WHERE id = ${productId} FOR UPDATE`;
}

//registrar el ajuste del stock de un producto
export const registerAdjustment = async (productId, data) => {
    return prisma.$transaction(async (tx) => {
    await lockProduct(tx, productId);

    const product = await tx.product.findUnique({ where: { id: productId } });
    if (!product) {
        throw new AppError("Producto no encontrado", 404);
    }

    const newStock = product.stock + data.quantity;
    if (newStock < 0) {
        throw new AppError("El ajuste dejaría el stock en negativo", 409);
    }

    const movement = await tx.stockMovement.create({
        data: {
        productId,
        type: "AJUSTE",
        quantity: data.quantity,
        reason: data.reason,
    },
    })

    const updated = await tx.product.update({
        where: { id: productId },
        data: { stock: newStock },
    })

    return { product: updated, movement };
    })
}


// registra el ingreso de cada producto y actualiza el stock viejo con el nuevo
export const registerIngress = async (productId, data) => {
    return prisma.$transaction(async (tx) => {
    await lockProduct(tx, productId);

    const product = await tx.product.findUnique({ where: { id: productId } });
    if (!product) {
        throw new AppError("Producto no encontrado", 404);
    }

    const newStock = product.stock + data.quantity;
    const newCost = product.costPrice
        .times(product.stock)
        .plus(new Prisma.Decimal(data.unitCost).times(data.quantity))
        .div(newStock)
        .toDecimalPlaces(2);

    const movement = await tx.stockMovement.create({
        data: {
        productId,
        type: "INGRESO",
        quantity: data.quantity,
        unitCost: data.unitCost,
        reason: data.reason,
        },
    });

    const updated = await tx.product.update({
        where: { id: productId },
        data: { stock: newStock, costPrice: newCost },
    });

    return { product: updated, movement };
    });
};