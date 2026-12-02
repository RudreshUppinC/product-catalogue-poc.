"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SmtpEmailProvider = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
class SmtpEmailProvider {
    transporter;
    from;
    constructor(config) {
        this.from = config.from;
        this.transporter = nodemailer_1.default.createTransport({
            host: config.host,
            port: config.port,
            secure: config.secure,
            ...(config.user && config.pass
                ? {
                    auth: {
                        user: config.user,
                        pass: config.pass,
                    },
                }
                : {}),
        });
    }
    async sendEmail(message) {
        await this.transporter.sendMail({
            from: this.from,
            to: message.to,
            replyTo: message.replyTo,
            subject: message.subject,
            text: message.text,
            html: message.html,
        });
    }
}
exports.SmtpEmailProvider = SmtpEmailProvider;
//# sourceMappingURL=smtp-email.provider.js.map