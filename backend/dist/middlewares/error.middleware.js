"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFoundHandler = notFoundHandler;
exports.errorHandler = errorHandler;
const zod_1 = require("zod");
const app_error_1 = require("../utils/app-error");
function notFoundHandler(req, _res, next) {
    next(app_error_1.AppError.notFound(`Route ${req.method} ${req.originalUrl} not found`));
}
function errorHandler(err, _req, res, _next) {
    if (err instanceof zod_1.ZodError) {
        res.status(400).json({
            error: 'Validation failed',
            details: err.issues.map((issue) => ({
                path: issue.path.join('.'),
                message: issue.message,
            })),
        });
        return;
    }
    if (err instanceof app_error_1.AppError) {
        res.status(err.statusCode).json({
            error: err.message,
            ...(err.details !== undefined ? { details: err.details } : {}),
        });
        return;
    }
    if (err instanceof SyntaxError && 'status' in err && err.status === 400) {
        res.status(400).json({ error: 'Invalid JSON payload' });
        return;
    }
    console.error('[UnhandledError]', err);
    res.status(500).json({ error: 'Internal server error' });
}
//# sourceMappingURL=error.middleware.js.map