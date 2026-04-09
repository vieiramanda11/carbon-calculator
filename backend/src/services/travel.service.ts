import { TravelInput, TravelResult } from '../types/carbon.types';
import { TRAVEL_EMISSION_FACTORS, CONVERSION_FACTORS } from './constants/emission-factors';

export const calculateTravelEmissions = (input: TravelInput): TravelResult => {
  let distanceKm = input.distance;

  // Convert miles to km if necessary
  if (input.unit === 'miles') {
    distanceKm = input.distance * CONVERSION_FACTORS.MILES_TO_KM;
  }

  // Get emission factor for vehicle type
  const emissionFactor = TRAVEL_EMISSION_FACTORS[input.vehicleType];

  // Calculate emissions
  const emissions = distanceKm * emissionFactor;

  return {
    vehicleType: input.vehicleType,
    distance: input.distance,
    unit: input.unit,
    emissions: Number(emissions.toFixed(2)),
    emissionsFactor: emissionFactor,
  };
};
