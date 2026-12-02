"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createProductRouter = createProductRouter;
const express_1 = require("express");
const validate_middleware_1 = require("../middlewares/validate.middleware");
const product_schema_1 = require("../schemas/product.schema");
const async_handler_1 = require("../utils/async-handler");
function createProductRouter(controller) {
    const router = (0, express_1.Router)();
    router.get('/featured', (0, async_handler_1.asyncHandler)(controller.getFeatured));
    router.get('/search', (0, validate_middleware_1.validate)({ query: product_schema_1.searchProductsQuerySchema }), (0, async_handler_1.asyncHandler)(controller.search));
    router.get('/:id', (0, validate_middleware_1.validate)({ params: product_schema_1.productIdParamsSchema }), (0, async_handler_1.asyncHandler)(controller.getById));
    return router;
}
//# sourceMappingURL=product.routes.js.map