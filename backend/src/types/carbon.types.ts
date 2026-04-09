// Travel types
export interface TravelInput {
  vehicleType: 'gasoline_car' | 'electric_car' | 'bus' | 'train' | 'plane';
  distance: number; // em km
  unit: 'km' | 'miles';
}

export interface TravelResult {
  vehicleType: string;
  distance: number;
  unit: string;
  emissions: number; // kg CO2
  emissionsFactor: number;
}

// Food types
export interface FoodInput {
  beefWeekly: number; // kg por semana
  chickenWeekly: number;
  fishWeekly: number;
  dairyWeekly: number;
  eggsWeekly: number;
  vegetablesWeekly: number;
  fruitsWeekly: number;
  grainsWeekly: number;
}

export interface FoodResult {
  totalEmissionsYearly: number; // kg CO2e por ano
  breakdown: {
    beef: number;
    chicken: number;
    fish: number;
    dairy: number;
    eggs: number;
    vegetables: number;
    fruits: number;
    grains: number;
  };
}

// Combined result
export interface CarbonFootprintResult {
  travel?: TravelResult;
  food?: FoodResult;
  totalEmissions?: number;
  message: string;
}
