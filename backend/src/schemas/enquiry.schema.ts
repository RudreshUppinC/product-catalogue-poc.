import { z } from 'zod';

export const createEnquiryBodySchema = z.object({
  productId: z.coerce.number().int().positive('productId must be a positive integer'),
  name: z.string().trim().min(1, 'Name is required').max(120),
  email: z.string().trim().email('Valid email address is required'),
  phone: z
    .string()
    .trim()
    .max(40)
    .optional()
    .transform((val) => (val && val.length > 0 ? val : undefined)),
  message: z.string().trim().min(1, 'Message is required').max(2000),
});
