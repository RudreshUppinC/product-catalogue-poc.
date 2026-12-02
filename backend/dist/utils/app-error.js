"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppError = void 0;
class AppError extends Error {
    statusCode;
    details;
    constructor(statusCode, message, details) {
        super(message);
        this.name = 'AppError';
        this.statusCode = statusCode;
        this.details = details;
        Object.setPrototypeOf(this, AppError.prototype);
    }
    static badRequest(message, details) {
        return new AppError(400, message, details);
    }
    static notFound(message) {
        return new AppError(404, message);
    }
    static badGateway(message) {
        return new AppError(502, message);
    }
}
exports.AppError = AppError;
//# sourceMappingURL=app-error.js.map