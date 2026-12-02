"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCategoryRouter = createCategoryRouter;
const express_1 = require("express");
const validate_middleware_1 = require("../middlewares/validate.middleware");
const product_schema_1 = require("../schemas/product.schema");
const async_handler_1 = require("../utils/async-handler");
function createCategoryRouter(controller) {
    const router = (0, express_1.Router)();
    router.get('/', (0, async_handler_1.asyncHandler)(controller.getAll));
    router.get('/:category/products', (0, validate_middleware_1.validate)({ params: product_schema_1.categoryParamsSchema }), (0, async_handler_1.asyncHandler)(controller.getProducts));
    return router;
}
//# sourceMappingURL=category.routes.js.map