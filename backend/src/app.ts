import cors from 'cors';
import express, { Express } from 'express';
import helmet from 'helmet';
import { env } from './config/env';
import { CategoryController } from './controllers/category.controller';
import { EnquiryController } from './controllers/enquiry.controller';
import { HealthController } from './controllers/health.controller';
import { ProductController } from './controllers/product.controller';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware';
import {
  createEmailProvider,
  createProductProvider,
  EmailProvider,
  ProductProvider,
} from './providers';
import { createApiRouter } from './routes';
import { EnquiryService } from './services/enquiry.service';
import { ProductService } from './services/product.service';

export interface AppDependencies {
  productProvider?: ProductProvider;
  emailProvider?: EmailProvider;
  salesInboxEmail?: string;
  corsOrigin?: string;
}

export function createApp(deps: AppDependencies = {}): Express {
  const app = express();

  const productProvider = deps.productProvider ?? createProductProvider(env);
  const emailProvider = deps.emailProvider ?? createEmailProvider(env);
  const salesInboxEmail = deps.salesInboxEmail ?? env.SALES_INBOX_EMAIL;
  const corsOrigin = deps.corsOrigin ?? env.CORS_ORIGIN;

  const productService = new ProductService(productProvider);
  const enquiryService = new EnquiryService(productProvider, emailProvider, salesInboxEmail);

  const healthController = new HealthController();
  const productController = new ProductController(productService);
  const categoryController = new CategoryController(productService);
  const enquiryController = new EnquiryController(enquiryService);

  app.disable('x-powered-by');
  app.use(helmet());
  app.use(
    cors({
      origin: corsOrigin === '*' ? '*' : corsOrigin.split(',').map((origin) => origin.trim()),
    }),
  );
  app.use(express.json({ limit: '100kb' }));

  app.use(
    '/api',
    createApiRouter({
      healthController,
      productController,
      categoryController,
      enquiryController,
    }),
  );

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
