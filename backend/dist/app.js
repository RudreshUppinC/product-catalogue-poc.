"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApp = createApp;
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const env_1 = require("./config/env");
const category_controller_1 = require("./controllers/category.controller");
const enquiry_controller_1 = require("./controllers/enquiry.controller");
const health_controller_1 = require("./controllers/health.controller");
const product_controller_1 = require("./controllers/product.controller");
const error_middleware_1 = require("./middlewares/error.middleware");
const providers_1 = require("./providers");
const routes_1 = require("./routes");
const enquiry_service_1 = require("./services/enquiry.service");
const product_service_1 = require("./services/product.service");
function createApp(deps = {}) {
    const app = (0, express_1.default)();
    const productProvider = deps.productProvider ?? (0, providers_1.createProductProvider)(env_1.env);
    const emailProvider = deps.emailProvider ?? (0, providers_1.createEmailProvider)(env_1.env);
    const salesInboxEmail = deps.salesInboxEmail ?? env_1.env.SALES_INBOX_EMAIL;
    const corsOrigin = deps.corsOrigin ?? env_1.env.CORS_ORIGIN;
    const productService = new product_service_1.ProductService(productProvider);
    const enquiryService = new enquiry_service_1.EnquiryService(productProvider, emailProvider, salesInboxEmail);
    const healthController = new health_controller_1.HealthController();
    const productController = new product_controller_1.ProductController(productService);
    const categoryController = new category_controller_1.CategoryController(productService);
    const enquiryController = new enquiry_controller_1.EnquiryController(enquiryService);
    app.disable('x-powered-by');
    app.use((0, helmet_1.default)());
    app.use((0, cors_1.default)({
        origin: corsOrigin === '*' ? '*' : corsOrigin.split(',').map((origin) => origin.trim()),
    }));
    app.use(express_1.default.json({ limit: '100kb' }));
    app.use('/api', (0, routes_1.createApiRouter)({
        healthController,
        productController,
        categoryController,
        enquiryController,
    }));
    app.use(error_middleware_1.notFoundHandler);
    app.use(error_middleware_1.errorHandler);
    return app;
}
//# sourceMappingURL=app.js.map