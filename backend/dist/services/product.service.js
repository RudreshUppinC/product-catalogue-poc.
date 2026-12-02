"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductService = void 0;
const app_error_1 = require("../utils/app-error");
class ProductService {
    productProvider;
    constructor(productProvider) {
        this.productProvider = productProvider;
    }
    async getFeaturedProducts(limit = 5) {
        const products = await this.productProvider.getAllProducts();
        return this.sortByRatingDesc(products).slice(0, limit);
    }
    async getCategories() {
        return this.productProvider.getCategories();
    }
    async getCategoryProducts(category) {
        const products = await this.productProvider.getProductsByCategory(category);
        const sorted = this.sortByRatingDesc(products);
        return {
            topRated: sorted.slice(0, 3),
            additional: sorted.slice(3),
        };
    }
    async searchProducts(query) {
        const term = query.trim().toLowerCase();
        if (!term) {
            return [];
        }
        const products = await this.productProvider.getAllProducts();
        return products.filter((product) => product.title.toLowerCase().includes(term) ||
            product.description.toLowerCase().includes(term) ||
            product.category.toLowerCase().includes(term));
    }
    async getProductById(id) {
        const product = await this.productProvider.getProductById(id);
        if (!product) {
            throw app_error_1.AppError.notFound(`Product with id ${id} not found`);
        }
        return product;
    }
    sortByRatingDesc(products) {
        return [...products].sort((a, b) => {
            const rateDiff = (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0);
            if (rateDiff !== 0) {
                return rateDiff;
            }
            return (b.rating?.count ?? 0) - (a.rating?.count ?? 0);
        });
    }
}
exports.ProductService = ProductService;
//# sourceMappingURL=product.service.js.map