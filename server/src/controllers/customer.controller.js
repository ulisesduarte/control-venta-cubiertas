import { custom, parse } from "zod";
import * as customerService from "../services/customer.service.js";
import { parseId } from "../utils/parseId.js";

export const getCustomers = async(req,res) => {
    const customers = await customerService.listCustomers();
    res.json(customers);
}

export const getCustomer = async(req,res) => {
    const customer = await customerService.getCustomerById(parseId(req.params.id));
    res.json(customer);
}

export const postCustomer = async(req,res) => {
    const customer = await customerService.createCustomer(req.body);
    res.status(201).json(customer);
}

export const patchCustomer = async() => {
    const customer = await customerService.updateCustomer(
        parseId(req.params.id),
        req.body);
        res.json(customer);
}

export const removeCustomer = async(req,res) => {
    const customer = await customerService.deactiveCustomer(parseId(req.params.id));
    res.json(customer);
}