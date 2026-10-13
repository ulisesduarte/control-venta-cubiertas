import { Router } from "express";
import { 
        getProducts, 
        getProduct, 
        postProduct,
        patchProduct, 
        removeProduct,            
} from "../controllers/product.controller.js";
import { validate } from "../middlewares/validate.js";
import { createProductSchema, updateProductSchema } from "../validators/product.validators.js";


//ruta para productos
const router = Router();

//listar todos los productos
router.get("/", getProducts);
router.get("/:id", getProduct);
//primero valida los datos de entrada y si esta todo OK crea el producto, si no, devuelve un error 400 con los detalles de la validacion
router.post("/", validate(createProductSchema), postProduct);
router.patch("/:id", validate(updateProductSchema), patchProduct);
router.delete("/:id", removeProduct);


export default router;