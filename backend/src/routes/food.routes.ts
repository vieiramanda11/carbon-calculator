import { Router } from 'express';
import { calculateFood } from '../controllers/food.controller';

export const foodRouter: Router = Router();

foodRouter.post('/', calculateFood);
