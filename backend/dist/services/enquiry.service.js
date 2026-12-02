"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnquiryService = void 0;
const app_error_1 = require("../utils/app-error");
class EnquiryService {
    productProvider;
    emailProvider;
    salesInboxEmail;
    constructor(productProvider, emailProvider, salesInboxEmail) {
        this.productProvider = productProvider;
        this.emailProvider = emailProvider;
        this.salesInboxEmail = salesInboxEmail;
    }
    async submitEnquiry(input) {
        const product = await this.productProvider.getProductById(input.productId);
        if (!product) {
            throw app_error_1.AppError.notFound(`Product with id ${input.productId} not found`);
        }
        const lines = [
            `New Product Enquiry`,
            `-------------------`,
            `Product ID: ${product.id}`,
            `Product Title: ${product.title}`,
            `Category: ${product.category}`,
            `Price: $${product.price.toFixed(2)}`,
            ``,
            `Customer Name: ${input.name}`,
            `Customer Email: ${input.email}`,
            `Customer Phone: ${input.phone || 'Not provided'}`,
            ``,
            `Message:`,
            input.message,
        ];
        await this.emailProvider.sendEmail({
            to: this.salesInboxEmail,
            replyTo: input.email,
            subject: `Product Enquiry: ${product.title} (#${product.id})`,
            text: lines.join('\n'),
        });
    }
}
exports.EnquiryService = EnquiryService;
//# sourceMappingURL=enquiry.service.js.map