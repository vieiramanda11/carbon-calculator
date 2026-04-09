import axios from 'axios';
import { TravelInput, TravelResult, FoodInput, FoodResult } from '../types/carbon.types';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const calculateTravel = async (data: TravelInput): Promise<TravelResult> => {
  const response = await api.post<TravelResult>('/carbon/travel', data);
  return response.data;
};

export const calculateFood = async (data: FoodInput): Promise<FoodResult> => {
  const response = await api.post<FoodResult>('/carbon/food', data);
  return response.data;
};
