import { z } from 'zod';

export const productIdParamsSchema = z.object({
  id: z.coerce.number().int().positive('Product id must be a positive integer'),
});

export const searchProductsQuerySchema = z.object({
  q: z.string().trim().min(1, 'Search query "q" is required'),
});

export const categoryParamsSchema = z.object({
  category: z.string().trim().min(1, 'Category is required'),
});
