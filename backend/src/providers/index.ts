import { Env } from '../config/env';
import { ConsoleEmailProvider } from './console-email.provider';
import { EmailProvider } from './email.provider';
import { FakeStoreProductProvider } from './fakestore.provider';
import { ProductProvider } from './product.provider';
import { SmtpEmailProvider } from './smtp-email.provider';

export function createProductProvider(env: Env): ProductProvider {
  return new FakeStoreProductProvider({
    baseUrl: env.FAKESTORE_BASE_URL,
    cacheTtlSeconds: env.CACHE_TTL_SECONDS,
  });
}

export function createEmailProvider(env: Env): EmailProvider {
  if (env.EMAIL_PROVIDER === 'smtp') {
    if (!env.SMTP_HOST || !env.SMTP_PORT || !env.SMTP_FROM) {
      throw new Error('Missing required SMTP configuration for SmtpEmailProvider');
    }

    return new SmtpEmailProvider({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_SECURE,
      user: env.SMTP_USER || undefined,
      pass: env.SMTP_PASS || undefined,
      from: env.SMTP_FROM,
    });
  }

  return new ConsoleEmailProvider();
}

export { ProductProvider } from './product.provider';
export { FakeStoreProductProvider } from './fakestore.provider';
export { EmailProvider } from './email.provider';
export { ConsoleEmailProvider } from './console-email.provider';
export { SmtpEmailProvider } from './smtp-email.provider';
