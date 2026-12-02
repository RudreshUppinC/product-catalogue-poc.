import { Router } from 'express';
import { CategoryController } from '../controllers/category.controller';
import { EnquiryController } from '../controllers/enquiry.controller';
import { HealthController } from '../controllers/health.controller';
import { ProductController } from '../controllers/product.controller';
import { createCategoryRouter } from './category.routes';
import { createEnquiryRouter } from './enquiry.routes';
import { createHealthRouter } from './health.routes';
import { createProductRouter } from './product.routes';

export interface ApiControllers {
  healthController: HealthController;
  productController: ProductController;
  categoryController: CategoryController;
  enquiryController: EnquiryController;
}

export function createApiRouter(controllers: ApiControllers): Router {
  const router = Router();

  router.use('/health', createHealthRouter(controllers.healthController));
  router.use('/products', createProductRouter(controllers.productController));
  router.use('/categories', createCategoryRouter(controllers.categoryController));
  router.use('/enquiries', createEnquiryRouter(controllers.enquiryController));

  return router;
}
