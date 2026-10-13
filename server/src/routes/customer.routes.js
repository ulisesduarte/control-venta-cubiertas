import { Router } from "express";
import {
    getCustomers,
    getCustomer,
    postCustomer,
    patchCustomer,
    removeCustomer,
} from "../controllers/customer.controller.js";
import { validate } from "../middlewares/validate.js";
import { createCustomerSchema, updateCustomerSchema } from "../validators/customer.validator.js";
import { deactiveCustomer } from "../services/customer.service";


const router = Router();

router.get("/", getCustomers);
router.get("/:id", getCustomer);
router.post("/", validate(createCustomerSchema), postCustomer);
router.patch("/:id", validate(updateCustomerSchema), patchCustomer);
router.delete("/:id", deactiveCustomer);

export default router;