import { Router } from 'express';
import { CategoryController } from '../controllers/category.controller';
import { validate } from '../middlewares/validate.middleware';
import { categoryParamsSchema } from '../schemas/product.schema';
import { asyncHandler } from '../utils/async-handler';

export function createCategoryRouter(controller: CategoryController): Router {
  const router = Router();

  router.get('/', asyncHandler(controller.getAll));
  router.get(
    '/:category/products',
    validate({ params: categoryParamsSchema }),
    asyncHandler(controller.getProducts),
  );

  return router;
}
