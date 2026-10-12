import { Router } from "express";
import { getProducts, postProduct } from "../controllers/product.controller.js";
import { validate } from "../middlewares/validate.js";
import { createProductSchema } from "../validators/product.validators.js";


//ruta para productos
const router = Router();

//listar todos los productos
router.get("/", getProducts);
//primero valida los datos de entrada y si esta todo OK crea el producto, si no, devuelve un error 400 con los detalles de la validacion
router.post("/", validate(createProductSchema), postProduct);

export default router;