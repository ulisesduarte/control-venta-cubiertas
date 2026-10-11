import * as productService from "../services/product.service.js";

export const getProducts = async (req, res) => {
    const products = await productService.listProducts();
    res.json(products);
}
