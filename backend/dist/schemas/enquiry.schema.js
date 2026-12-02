"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createEnquiryBodySchema = void 0;
const zod_1 = require("zod");
exports.createEnquiryBodySchema = zod_1.z.object({
    productId: zod_1.z.coerce.number().int().positive('productId must be a positive integer'),
    name: zod_1.z.string().trim().min(1, 'Name is required').max(120),
    email: zod_1.z.string().trim().email('Valid email address is required'),
    phone: zod_1.z
        .string()
        .trim()
        .max(40)
        .optional()
        .transform((val) => (val && val.length > 0 ? val : undefined)),
    message: zod_1.z.string().trim().min(1, 'Message is required').max(2000),
});
//# sourceMappingURL=enquiry.schema.js.map