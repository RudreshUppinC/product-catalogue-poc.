import { EmailProvider } from '../providers/email.provider';
import { ProductProvider } from '../providers/product.provider';
import { EnquiryInput } from '../types/enquiry';
import { AppError } from '../utils/app-error';

export class EnquiryService {
  constructor(
    private readonly productProvider: ProductProvider,
    private readonly emailProvider: EmailProvider,
    private readonly salesInboxEmail: string,
  ) {}

  async submitEnquiry(input: EnquiryInput): Promise<void> {
    const product = await this.productProvider.getProductById(input.productId);
    if (!product) {
      throw AppError.notFound(`Product with id ${input.productId} not found`);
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
