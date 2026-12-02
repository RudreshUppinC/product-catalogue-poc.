"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createEnquiryRouter = createEnquiryRouter;
const express_1 = require("express");
const validate_middleware_1 = require("../middlewares/validate.middleware");
const enquiry_schema_1 = require("../schemas/enquiry.schema");
const async_handler_1 = require("../utils/async-handler");
function createEnquiryRouter(controller) {
    const router = (0, express_1.Router)();
    router.post('/', (0, validate_middleware_1.validate)({ body: enquiry_schema_1.createEnquiryBodySchema }), (0, async_handler_1.asyncHandler)(controller.create));
    return router;
}
//# sourceMappingURL=enquiry.routes.js.map