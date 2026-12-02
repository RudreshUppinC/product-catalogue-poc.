import { Router } from 'express';
import { EnquiryController } from '../controllers/enquiry.controller';
import { validate } from '../middlewares/validate.middleware';
import { createEnquiryBodySchema } from '../schemas/enquiry.schema';
import { asyncHandler } from '../utils/async-handler';

export function createEnquiryRouter(controller: EnquiryController): Router {
  const router = Router();

  router.post('/', validate({ body: createEnquiryBodySchema }), asyncHandler(controller.create));

  return router;
}
