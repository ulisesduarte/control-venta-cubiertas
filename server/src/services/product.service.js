import prisma from "../config/prisma.js";

//listar todos los productos activos
export const listProducts = async() => {
    return prisma.product.findMany(
        {
            where: { active: true},
            orderBy: [ { brand: "asc"}, {model:"asc"}]
        }
    );
}

//crear un producto
export const createProduct = async(data) => {
    //devuelve el producto creado y si el stock es mayor a 0, crea un movimiento de stock inicial
    return prisma.product.create({
        data: {
            ...data,
            stockMovements: data.stock > 0
                ? {
                    create: {
                        type: "INGRESO",
                        quantity: data.stock,
                        unitCost: data.costPrice,
                        reason: "Stock inicial",
                    },
                }
        // si el stock es 0, no crea un movimiento de stock
        : undefined
        }
    })
}