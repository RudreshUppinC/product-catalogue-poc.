"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HealthController = void 0;
class HealthController {
    getHealth(_req, res) {
        res.status(200).json({ status: 'ok' });
    }
}
exports.HealthController = HealthController;
//# sourceMappingURL=health.controller.js.map