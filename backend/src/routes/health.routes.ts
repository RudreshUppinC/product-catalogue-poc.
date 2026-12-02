import { Router } from 'express';
import { HealthController } from '../controllers/health.controller';

export function createHealthRouter(controller: HealthController): Router {
  const router = Router();
  router.get('/', (req, res) => controller.getHealth(req, res));
  return router;
}
