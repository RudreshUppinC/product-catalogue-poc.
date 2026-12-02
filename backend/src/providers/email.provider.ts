import { EmailMessage } from '../types/enquiry';

export interface EmailProvider {
  sendEmail(message: EmailMessage): Promise<void>;
}
