import prisma from "../config/prisma.js";
import { AppError } from "../utils/AppError.js";


export const listCustomers = async() => {
    return prisma.customer.findMany({
        where: { active: true},
        orderBy: { name: "asc"},
    })
}

export const getCustomerById = async(id) => {
    const customer = await prisma.customer.findUnique({
        where: {id}
    })
    if (!customer) {
        throw new AppError("Cliente no encontrado", 404);
    }
    return customer;
}

export const createCustomer = async(data) => {
    return prisma.customer.create({data});
}

export const updateCustomer = async(id, data) => {
    return prisma.customer.update({ where: {id}, data});
}

export const deactiveCustomer = async(id, data) => {
    return prisma.customer.update( {where: {id}, data: { active: false }});
}