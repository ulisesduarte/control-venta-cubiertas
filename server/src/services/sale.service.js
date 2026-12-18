import prisma from "../config/prisma.js";
import { Prisma } from "../../generated/prisma/client.ts";
import { AppError } from "../utils/AppError.js";

export const createSale = async (data) => {
    const quantities = new Map();
    for (const item of data.items) {
        const current = quantities.get(item.productId) ?? 0;
        quantities.set(item.productId, current + item.quantity);
    }
    const productIds = [...quantities.keys()].sort((a, b) => a - b);

    return prisma.$transaction(async (tx) => {
        await tx.$queryRaw`
        SELECT id FROM "Product"
        WHERE id IN (${Prisma.join(productIds)})
        ORDER BY id
        FOR UPDATE`;

        const products = await tx.product.findMany({
            where: { id: { in: productIds } },
        });
        const productById = new Map(products.map((p) => [p.id, p]));

        for (const productId of productIds) {
            const product = productById.get(productId);
            const quantity = quantities.get(productId);

            if (!product) {
                throw new AppError(`Producto ${productId} no encontrado`, 404);
            }
            if (!product.active) {
                throw new AppError(
                    `El producto ${product.brand} ${product.model} está desactivado`,
                    409
                );
            }
            if (product.stock < quantity) {
                throw new AppError(
                    `Stock insuficiente para ${product.brand} ${product.model}: ` +
                    `disponible ${product.stock}, pedido ${quantity}`,
                    409
                );
            }
        }

        if (data.customerId) {
            const customer = await tx.customer.findUnique({
                where: { id: data.customerId },
            });
            if (!customer) {
                throw new AppError("Cliente no encontrado", 404);
            }
            if (!customer.active) {
                throw new AppError("El cliente está desactivado", 409);
            }
        }

        let subtotal = new Prisma.Decimal(0);
        for (const productId of productIds) {
            const product = productById.get(productId);
            const quantity = quantities.get(productId);
            subtotal = subtotal.plus(product.salePrice.times(quantity));
        }

        const discount = new Prisma.Decimal(data.discount);
        if (discount.greaterThan(subtotal)) {
            throw new AppError("El descuento no puede superar el subtotal", 400);
        }
        const total = subtotal.minus(discount).toDecimalPlaces(2);

        const sale = await tx.sale.create({
            data: {
                customerId: data.customerId ?? null,
                paymentMethod: data.paymentMethod,
                discount,
                total,
                notes: data.notes ?? null,
                items: {
                    create: productIds.map((productId) => {
                        const product = productById.get(productId);
                        return {
                            productId,
                            quantity: quantities.get(productId),
                            unitPrice: product.salePrice,
                            unitCost: product.costPrice,
                        };
                    }),
                },
            },
            include: { items: true },
        });

        for (const productId of productIds) {
            const quantity = quantities.get(productId);

            await tx.product.update({
                where: { id: productId },
                data: { stock: { decrement: quantity } },
            });

            await tx.stockMovement.create({
                data: {
                    productId,
                    type: "VENTA",
                    quantity: -quantity,
                    saleId: sale.id,
                },
            });
        }

        return sale;
    });
};