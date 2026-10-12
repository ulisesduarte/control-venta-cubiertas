import * as productService from "../services/product.service.js";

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