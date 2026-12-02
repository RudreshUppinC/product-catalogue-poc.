import { EmailMessage } from '../types/enquiry';
import { EmailProvider } from './email.provider';

export class ConsoleEmailProvider implements EmailProvider {
  async sendEmail(message: EmailMessage): Promise<void> {
    console.info('[ConsoleEmailProvider] Dispatching email:', {
      to: message.to,
      replyTo: message.replyTo,
      subject: message.subject,
      text: message.text,
    });
  }
}
