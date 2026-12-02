"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = exports.envSchema = void 0;
exports.parseEnv = parseEnv;
const dotenv_1 = __importDefault(require("dotenv"));
const zod_1 = require("zod");
dotenv_1.default.config();
const booleanString = zod_1.z
    .enum(['true', 'false'])
    .optional()
    .transform((val) => val === 'true');
exports.envSchema = zod_1.z
    .object({
    NODE_ENV: zod_1.z.enum(['development', 'test', 'production']).default('development'),
    PORT: zod_1.z.coerce.number().int().positive().default(3000),
    CORS_ORIGIN: zod_1.z.string().min(1).default('*'),
    FAKESTORE_BASE_URL: zod_1.z.string().url().default('https://fakestoreapi.com'),
    CACHE_TTL_SECONDS: zod_1.z.coerce.number().int().nonnegative().default(300),
    EMAIL_PROVIDER: zod_1.z.enum(['console', 'smtp']).default('console'),
    SALES_INBOX_EMAIL: zod_1.z.string().email().default('sales@example.com'),
    SMTP_HOST: zod_1.z.string().optional(),
    SMTP_PORT: zod_1.z.coerce.number().int().positive().optional(),
    SMTP_SECURE: booleanString,
    SMTP_USER: zod_1.z.string().optional(),
    SMTP_PASS: zod_1.z.string().optional(),
    SMTP_FROM: zod_1.z.string().email().optional(),
})
    .superRefine((data, ctx) => {
    if (data.EMAIL_PROVIDER === 'smtp') {
        const requiredFields = [
            'SMTP_HOST',
            'SMTP_PORT',
            'SMTP_FROM',
        ];
        for (const field of requiredFields) {
            if (!data[field]) {
                ctx.addIssue({
                    code: zod_1.z.ZodIssueCode.custom,
                    path: [field],
                    message: `${field} is required when EMAIL_PROVIDER is "smtp"`,
                });
            }
        }
        if ((data.SMTP_USER && !data.SMTP_PASS) || (!data.SMTP_USER && data.SMTP_PASS)) {
            ctx.addIssue({
                code: zod_1.z.ZodIssueCode.custom,
                path: [data.SMTP_USER ? 'SMTP_PASS' : 'SMTP_USER'],
                message: 'SMTP_USER and SMTP_PASS must both be provided together',
            });
        }
    }
});
function parseEnv(rawEnv) {
    const parsed = exports.envSchema.safeParse(rawEnv);
    if (!parsed.success) {
        const details = parsed.error.issues
            .map((issue) => `${issue.path.join('.') || 'env'}: ${issue.message}`)
            .join('; ');
        throw new Error(`Invalid environment configuration: ${details}`);
    }
    return parsed.data;
}
exports.env = parseEnv(process.env);
//# sourceMappingURL=env.js.map