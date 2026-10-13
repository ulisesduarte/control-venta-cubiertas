import * as productService from "../services/product.service.js";
import { parseId } from "../utils/parseId.js";

//conseguir todos los productos
export const getProducts = async (req, res) => {
    const products = await productService.listProducts();
    res.json(products);
}

//crear un producto
export const postProduct = async (req, res) => {
    const product = await productService.createProduct(req.body);
    res.status(201).json(product);
}

export const getProduct = async(req,res) => {
    const product = await productService.getProductById(parseId(req.params.id));
    res.json(product);
}

export const patchProduct = async(req,res) => {
    const product = await productService.updateProduct(parseId(req.params.id), req.body);
    res.json(product);
}

export const removeProduct = async(req,res) => {
    const product = productService.deactiveProduct(parseId(req.params.id));
    res.json(product);
}