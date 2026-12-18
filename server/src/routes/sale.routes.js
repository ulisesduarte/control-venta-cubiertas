import { Router } from "express";
import { postSale } from "../controllers/sale.controller.js";
import { validate } from "../middlewares/validate.js";
import { createSaleSchema } from "../validators/sale.validator.js";

const router = Router();

router.post("/", validate(createSaleSchema), postSale);

export default router;