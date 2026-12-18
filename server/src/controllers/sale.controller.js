import * as saleService from "../services/sale.service.js";

export const postSale = async (req, res) => {
    const sale = await saleService.createSale(req.body);
    res.status(201).json(sale);
};