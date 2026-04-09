import { Router } from 'express';
import { calculateTravel } from '../controllers/travel.controller';

export const travelRouter: Router = Router();

travelRouter.post('/', calculateTravel);
