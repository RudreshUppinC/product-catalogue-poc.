"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductController = void 0;
class ProductController {
    productService;
    constructor(productService) {
        this.productService = productService;
    }
    getFeatured = async (_req, res) => {
        const products = await this.productService.getFeaturedProducts();
        res.status(200).json(products);
    };
    search = async (req, res) => {
        const query = String(req.query.q ?? '');
        const products = await this.productService.searchProducts(query);
        res.status(200).json(products);
    };
    getById = async (req, res) => {
        const id = Number(req.params.id);
        const product = await this.productService.getProductById(id);
        res.status(200).json(product);
    };
}
exports.ProductController = ProductController;
//# sourceMappingURL=product.controller.js.map