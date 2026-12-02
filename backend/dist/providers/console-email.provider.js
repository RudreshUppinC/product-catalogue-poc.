"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConsoleEmailProvider = void 0;
class ConsoleEmailProvider {
    async sendEmail(message) {
        console.info('[ConsoleEmailProvider] Dispatching email:', {
            to: message.to,
            replyTo: message.replyTo,
            subject: message.subject,
            text: message.text,
        });
    }
}
exports.ConsoleEmailProvider = ConsoleEmailProvider;
//# sourceMappingURL=console-email.provider.js.map