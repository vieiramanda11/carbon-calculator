// Travel types
export interface TravelInput {
  vehicleType: 'gasoline_car' | 'electric_car' | 'bus' | 'train' | 'plane';
  distance: number;
  unit: 'km' | 'miles';
}

export interface TravelResult {
  vehicleType: string;
  distance: number;
  unit: string;
  emissions: number;
  emissionsFactor: number;
}

// Food types
export interface FoodInput {
  beefWeekly: number;
  chickenWeekly: number;
  fishWeekly: number;
  dairyWeekly: number;
  eggsWeekly: number;
  vegetablesWeekly: number;
  fruitsWeekly: number;
  grainsWeekly: number;
}

export interface FoodResult {
  totalEmissionsYearly: number;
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
