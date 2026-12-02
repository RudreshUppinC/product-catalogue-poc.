"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SmtpEmailProvider = exports.ConsoleEmailProvider = exports.FakeStoreProductProvider = void 0;
exports.createProductProvider = createProductProvider;
exports.createEmailProvider = createEmailProvider;
const console_email_provider_1 = require("./console-email.provider");
const fakestore_provider_1 = require("./fakestore.provider");
const smtp_email_provider_1 = require("./smtp-email.provider");
function createProductProvider(env) {
    return new fakestore_provider_1.FakeStoreProductProvider({
        baseUrl: env.FAKESTORE_BASE_URL,
        cacheTtlSeconds: env.CACHE_TTL_SECONDS,
    });
}
function createEmailProvider(env) {
    if (env.EMAIL_PROVIDER === 'smtp') {
        if (!env.SMTP_HOST || !env.SMTP_PORT || !env.SMTP_FROM) {
            throw new Error('Missing required SMTP configuration for SmtpEmailProvider');
        }
        return new smtp_email_provider_1.SmtpEmailProvider({
            host: env.SMTP_HOST,
            port: env.SMTP_PORT,
            secure: env.SMTP_SECURE,
            user: env.SMTP_USER || undefined,
            pass: env.SMTP_PASS || undefined,
            from: env.SMTP_FROM,
        });
    }
    return new console_email_provider_1.ConsoleEmailProvider();
}
var fakestore_provider_2 = require("./fakestore.provider");
Object.defineProperty(exports, "FakeStoreProductProvider", { enumerable: true, get: function () { return fakestore_provider_2.FakeStoreProductProvider; } });
var console_email_provider_2 = require("./console-email.provider");
Object.defineProperty(exports, "ConsoleEmailProvider", { enumerable: true, get: function () { return console_email_provider_2.ConsoleEmailProvider; } });
var smtp_email_provider_2 = require("./smtp-email.provider");
Object.defineProperty(exports, "SmtpEmailProvider", { enumerable: true, get: function () { return smtp_email_provider_2.SmtpEmailProvider; } });
//# sourceMappingURL=index.js.map