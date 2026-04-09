import { FoodInput, FoodResult } from '../types/carbon.types';
import { FOOD_EMISSION_FACTORS, CONVERSION_FACTORS } from './constants/emission-factors';

export const calculateFoodEmissions = (input: FoodInput): FoodResult => {
  const breakdown = {
    beef: input.beefWeekly * CONVERSION_FACTORS.WEEKS_PER_YEAR * FOOD_EMISSION_FACTORS.beef,
    chicken: input.chickenWeekly * CONVERSION_FACTORS.WEEKS_PER_YEAR * FOOD_EMISSION_FACTORS.chicken,
    fish: input.fishWeekly * CONVERSION_FACTORS.WEEKS_PER_YEAR * FOOD_EMISSION_FACTORS.fish,
    dairy: input.dairyWeekly * CONVERSION_FACTORS.WEEKS_PER_YEAR * FOOD_EMISSION_FACTORS.dairy,
    eggs: input.eggsWeekly * CONVERSION_FACTORS.WEEKS_PER_YEAR * FOOD_EMISSION_FACTORS.eggs,
    vegetables: input.vegetablesWeekly * CONVERSION_FACTORS.WEEKS_PER_YEAR * FOOD_EMISSION_FACTORS.vegetables,
    fruits: input.fruitsWeekly * CONVERSION_FACTORS.WEEKS_PER_YEAR * FOOD_EMISSION_FACTORS.fruits,
    grains: input.grainsWeekly * CONVERSION_FACTORS.WEEKS_PER_YEAR * FOOD_EMISSION_FACTORS.grains,
  };

  const totalEmissionsYearly = Object.values(breakdown).reduce((sum, val) => sum + val, 0);

  return {
    totalEmissionsYearly: Number(totalEmissionsYearly.toFixed(2)),
    breakdown: {
      beef: Number(breakdown.beef.toFixed(2)),
      chicken: Number(breakdown.chicken.toFixed(2)),
      fish: Number(breakdown.fish.toFixed(2)),
      dairy: Number(breakdown.dairy.toFixed(2)),
      eggs: Number(breakdown.eggs.toFixed(2)),
      vegetables: Number(breakdown.vegetables.toFixed(2)),
      fruits: Number(breakdown.fruits.toFixed(2)),
      grains: Number(breakdown.grains.toFixed(2)),
    },
  };
};
