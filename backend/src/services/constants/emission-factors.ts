export const TRAVEL_EMISSION_FACTORS = {
  gasoline_car: 0.251, // kg CO2 per km
  electric_car: 0.124,
  bus: 0.055,
  train: 0.025,
  plane: 0.149,
} as const;

export const FOOD_EMISSION_FACTORS = {
  beef: 27,        // kg CO2e per kg
  chicken: 6.9,
  fish: 6,
  dairy: 13.5,
  eggs: 4.8,
  vegetables: 2,
  fruits: 1.1,
  grains: 2.7,
} as const;

export const CONVERSION_FACTORS = {
  MILES_TO_KM: 1.60934,
  WEEKS_PER_YEAR: 52,
} as const;
