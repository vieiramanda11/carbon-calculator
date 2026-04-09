import { Router } from 'express';
import { travelRouter } from './travel.routes';
import { foodRouter } from './food.routes';

export const routes: Router = Router();

routes.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

routes.use('/carbon/travel', travelRouter);
routes.use('/carbon/food', foodRouter);
