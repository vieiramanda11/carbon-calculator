'use client';

import { useState } from 'react';
import {
  Box,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  Paper,
  Typography,
  Alert,
  CircularProgress,
} from '@mui/material';
import { calculateTravel } from '../services/api';
import { TravelInput, TravelResult } from '../types/carbon.types';

export function TravelCalculator() {
  const [vehicleType, setVehicleType] = useState<TravelInput['vehicleType']>('gasoline_car');
  const [distance, setDistance] = useState<string>('0');
  const [unit, setUnit] = useState<'km' | 'miles'>('km');
  const [result, setResult] = useState<TravelResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = async () => {
    setError(null);
    setResult(null);

    if (!distance || Number(distance) <= 0) {
      setError('Please enter a valid distance');
      return;
    }

    setLoading(true);

    try {
      const data: TravelInput = {
        vehicleType,
        distance: Number(distance),
        unit,
      };

      const res = await calculateTravel(data);
      setResult(res);
    } catch (err) {
      setError('Failed to calculate emissions. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ mt: 3 }}>
      <Paper elevation={2} sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Travel Emissions Calculator
        </Typography>

        <FormControl fullWidth sx={{ mt: 2 }}>
          <InputLabel>Vehicle Type</InputLabel>
          <Select
            value={vehicleType}
            label="Vehicle Type"
            onChange={(e) => setVehicleType(e.target.value as TravelInput['vehicleType'])}
          >
            <MenuItem value="gasoline_car">Gasoline Car</MenuItem>
            <MenuItem value="electric_car">Electric Car</MenuItem>
            <MenuItem value="bus">Bus</MenuItem>
            <MenuItem value="train">Train</MenuItem>
            <MenuItem value="plane">Plane</MenuItem>
          </Select>
        </FormControl>

        <TextField
          fullWidth
          label="Distance"
          type="number"
          value={distance}
          onChange={(e) => setDistance(e.target.value)}
          sx={{ mt: 2 }}
          slotProps={{ htmlInput: { min: 0, step: '0.1' } }}
        />

        <FormControl sx={{ mt: 2 }}>
          <RadioGroup row value={unit} onChange={(e) => setUnit(e.target.value as 'km' | 'miles')}>
            <FormControlLabel value="km" control={<Radio />} label="Kilometers" />
            <FormControlLabel value="miles" control={<Radio />} label="Miles" />
          </RadioGroup>
        </FormControl>

        <Button
          fullWidth
          variant="contained"
          onClick={handleCalculate}
          disabled={loading}
          sx={{ mt: 3 }}
        >
          {loading ? <CircularProgress size={24} /> : 'Calculate Emissions'}
        </Button>

        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}

        {result && (
          <Box sx={{ mt: 3 }}>
            <Alert severity="success">
              <Typography variant="h6">
                <strong>{result.emissions} kg CO2</strong>
              </Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                Traveling {result.distance} {result.unit} by {result.vehicleType.replace('_', ' ')}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Emission factor: {result.emissionsFactor} kg CO2/km
              </Typography>
            </Alert>
          </Box>
        )}
      </Paper>
    </Box>
  );
}
