"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryController = void 0;
class CategoryController {
    productService;
    constructor(productService) {
        this.productService = productService;
    }
    getAll = async (_req, res) => {
        const categories = await this.productService.getCategories();
        res.status(200).json(categories);
    };
    getProducts = async (req, res) => {
        const category = String(req.params.category ?? '');
        const result = await this.productService.getCategoryProducts(category);
        res.status(200).json(result);
    };
}
exports.CategoryController = CategoryController;
//# sourceMappingURL=category.controller.js.map