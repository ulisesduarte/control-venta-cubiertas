import prisma from "../config/prisma.js";

export const listProducts = async() => {
    return prisma.product.findMany(
        {
            where: { active: true},
            orderBy: [ { brand: "asc"}, {model:"asc"}]
        }
    );
}