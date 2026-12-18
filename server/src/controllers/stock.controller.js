import * as stockService from "../services/stock.service.js";
import { parseId } from "../utils/parseId.js";

//crea movimiento de stock por ajuste
export const postAdjustment = async (req, res) => {
    const result = await stockService.registerAdjustment(
    parseId(req.params.id),
    req.body
    );
    res.status(201).json(result);
};


export const postIngress = async (req, res) => {
    const result = await stockService.registerIngress(
    parseId(req.params.id),
    req.body
    );
    res.status(201).json(result);
};