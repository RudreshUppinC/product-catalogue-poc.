import { Router } from 'express';
import { ProductController } from '../controllers/product.controller';
import { validate } from '../middlewares/validate.middleware';
import { productIdParamsSchema, searchProductsQuerySchema } from '../schemas/product.schema';
import { asyncHandler } from '../utils/async-handler';

export function createProductRouter(controller: ProductController): Router {
  const router = Router();

  router.get('/featured', asyncHandler(controller.getFeatured));
  router.get('/search', validate({ query: searchProductsQuerySchema }), asyncHandler(controller.search));
  router.get('/:id', validate({ params: productIdParamsSchema }), asyncHandler(controller.getById));

  return router;
}
