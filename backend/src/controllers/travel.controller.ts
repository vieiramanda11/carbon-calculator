import { Request, Response } from 'express';
import { calculateTravelEmissions } from '../services/travel.service';
import { TravelInput } from '../types/carbon.types';

export const calculateTravel = (req: Request, res: Response): void => {
  try {
    const input: TravelInput = req.body;

    // Validate input
    if (!input.vehicleType || input.distance === undefined || !input.unit) {
      res.status(400).json({
        error: {
          message: 'Missing required fields: vehicleType, distance, unit',
        },
      });
      return;
    }

    if (input.distance < 0) {
      res.status(400).json({
        error: {
          message: 'Distance must be a positive number',
        },
      });
      return;
    }

    const validVehicleTypes = ['gasoline_car', 'electric_car', 'bus', 'train', 'plane'];
    if (!validVehicleTypes.includes(input.vehicleType)) {
      res.status(400).json({
        error: {
          message: `Invalid vehicle type. Must be one of: ${validVehicleTypes.join(', ')}`,
        },
      });
      return;
    }

    const validUnits = ['km', 'miles'];
    if (!validUnits.includes(input.unit)) {
      res.status(400).json({
        error: {
          message: 'Invalid unit. Must be either km or miles',
        },
      });
      return;
    }

    const result = calculateTravelEmissions(input);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      error: {
        message: 'Internal server error',
      },
    });
  }
};
