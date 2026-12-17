import prisma from "../config/prisma.js";
import { AppError } from "../utils/AppError.js";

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