import { Router } from "express";
import {
        getProducts,
        getProduct,
        postProduct,
        patchProduct,
        removeProduct,
} from "../controllers/product.controller.js";
import { postAdjustment, postIngress } from "../controllers/stock.controller.js";
import { validate } from "../middlewares/validate.js";
import { createProductSchema, updateProductSchema } from "../validators/product.validators.js";
import { createAdjustmentSchema, createIngressSchema } from "../validators/stock.validator.js";

//ruta para productos
const router = Router();

//listar todos los productos
router.get("/", getProducts);
router.get("/:id", getProduct);
//primero valida los datos de entrada y si esta todo OK crea el producto, si no, devuelve un error 400 con los detalles de la validacion
router.post("/", validate(createProductSchema), postProduct);
router.post("/:id/adjustments", validate(createAdjustmentSchema), postAdjustment);
router.post("/:id/ingresses", validate(createIngressSchema), postIngress);
router.patch("/:id", validate(updateProductSchema), patchProduct);
router.delete("/:id", removeProduct);


export default router;