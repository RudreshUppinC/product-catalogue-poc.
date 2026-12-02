"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.categoryParamsSchema = exports.searchProductsQuerySchema = exports.productIdParamsSchema = void 0;
const zod_1 = require("zod");
exports.productIdParamsSchema = zod_1.z.object({
    id: zod_1.z.coerce.number().int().positive('Product id must be a positive integer'),
});
exports.searchProductsQuerySchema = zod_1.z.object({
    q: zod_1.z.string().trim().min(1, 'Search query "q" is required'),
});
exports.categoryParamsSchema = zod_1.z.object({
    category: zod_1.z.string().trim().min(1, 'Category is required'),
});
//# sourceMappingURL=product.schema.js.map