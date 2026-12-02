import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const booleanString = z
  .enum(['true', 'false'])
  .optional()
  .transform((val) => val === 'true');

export const envSchema = z
  .object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    PORT: z.coerce.number().int().positive().default(3000),
    CORS_ORIGIN: z.string().min(1).default('*'),
    FAKESTORE_BASE_URL: z.string().url().default('https://fakestoreapi.com'),
    CACHE_TTL_SECONDS: z.coerce.number().int().nonnegative().default(300),
    EMAIL_PROVIDER: z.enum(['console', 'smtp']).default('console'),
    SALES_INBOX_EMAIL: z.string().email().default('sales@example.com'),
    SMTP_HOST: z.string().optional(),
    SMTP_PORT: z.coerce.number().int().positive().optional(),
    SMTP_SECURE: booleanString,
    SMTP_USER: z.string().optional(),
    SMTP_PASS: z.string().optional(),
    SMTP_FROM: z.string().email().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.EMAIL_PROVIDER === 'smtp') {
      const requiredFields: Array<keyof typeof data> = [
        'SMTP_HOST',
        'SMTP_PORT',
        'SMTP_FROM',
      ];
      for (const field of requiredFields) {
        if (!data[field]) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: [field],
            message: `${field} is required when EMAIL_PROVIDER is "smtp"`,
          });
        }
      }
      if ((data.SMTP_USER && !data.SMTP_PASS) || (!data.SMTP_USER && data.SMTP_PASS)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: [data.SMTP_USER ? 'SMTP_PASS' : 'SMTP_USER'],
          message: 'SMTP_USER and SMTP_PASS must both be provided together',
        });
      }
    }
  });

export type Env = z.infer<typeof envSchema>;

export function parseEnv(rawEnv: NodeJS.ProcessEnv): Env {
  const parsed = envSchema.safeParse(rawEnv);
  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.') || 'env'}: ${issue.message}`)
      .join('; ');
    throw new Error(`Invalid environment configuration: ${details}`);
  }
  return parsed.data;
}

export const env: Env = parseEnv(process.env);
