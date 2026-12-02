"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApiRouter = createApiRouter;
const express_1 = require("express");
const category_routes_1 = require("./category.routes");
const enquiry_routes_1 = require("./enquiry.routes");
const health_routes_1 = require("./health.routes");
const product_routes_1 = require("./product.routes");
function createApiRouter(controllers) {
    const router = (0, express_1.Router)();
    router.use('/health', (0, health_routes_1.createHealthRouter)(controllers.healthController));
    router.use('/products', (0, product_routes_1.createProductRouter)(controllers.productController));
    router.use('/categories', (0, category_routes_1.createCategoryRouter)(controllers.categoryController));
    router.use('/enquiries', (0, enquiry_routes_1.createEnquiryRouter)(controllers.enquiryController));
    return router;
}
//# sourceMappingURL=index.js.map