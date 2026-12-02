"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createHealthRouter = createHealthRouter;
const express_1 = require("express");
function createHealthRouter(controller) {
    const router = (0, express_1.Router)();
    router.get('/', (req, res) => controller.getHealth(req, res));
    return router;
}
//# sourceMappingURL=health.routes.js.map