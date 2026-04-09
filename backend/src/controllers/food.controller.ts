import { Request, Response } from 'express';
import { calculateFoodEmissions } from '../services/food.service';
import { FoodInput } from '../types/carbon.types';

export const calculateFood = (req: Request, res: Response): void => {
  try {
    const input: FoodInput = req.body;

    // Validate input - all fields are required
    const requiredFields = [
      'beefWeekly',
      'chickenWeekly',
      'fishWeekly',
      'dairyWeekly',
      'eggsWeekly',
      'vegetablesWeekly',
      'fruitsWeekly',
      'grainsWeekly',
    ];

    for (const field of requiredFields) {
      if (input[field as keyof FoodInput] === undefined) {
        res.status(400).json({
          error: {
            message: `Missing required field: ${field}`,
          },
        });
        return;
      }
    }

    // Validate that all values are non-negative
    for (const field of requiredFields) {
      const value = input[field as keyof FoodInput];
      if (typeof value !== 'number' || value < 0) {
        res.status(400).json({
          error: {
            message: `${field} must be a non-negative number`,
          },
        });
        return;
      }
    }

    const result = calculateFoodEmissions(input);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      error: {
        message: 'Internal server error',
      },
    });
  }
};
