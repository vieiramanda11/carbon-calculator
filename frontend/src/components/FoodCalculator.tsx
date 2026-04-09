'use client';

import { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Paper,
  Typography,
  Alert,
  CircularProgress,
  Divider,
  Stack,
} from '@mui/material';
import { calculateFood } from '../services/api';
import { FoodInput, FoodResult } from '../types/carbon.types';

export function FoodCalculator() {
  const [formData, setFormData] = useState({
    beefWeekly: '0',
    chickenWeekly: '0',
    fishWeekly: '0',
    dairyWeekly: '0',
    eggsWeekly: '0',
    vegetablesWeekly: '0',
    fruitsWeekly: '0',
    grainsWeekly: '0',
  });

  const [result, setResult] = useState<FoodResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (field: string, value: string) => {
    setFormData({
      ...formData,
      [field]: value,
    });
  };

  const handleCalculate = async () => {
    setError(null);
    setResult(null);
    setLoading(true);

    try {
      const data: FoodInput = {
        beefWeekly: Number(formData.beefWeekly) || 0,
        chickenWeekly: Number(formData.chickenWeekly) || 0,
        fishWeekly: Number(formData.fishWeekly) || 0,
        dairyWeekly: Number(formData.dairyWeekly) || 0,
        eggsWeekly: Number(formData.eggsWeekly) || 0,
        vegetablesWeekly: Number(formData.vegetablesWeekly) || 0,
        fruitsWeekly: Number(formData.fruitsWeekly) || 0,
        grainsWeekly: Number(formData.grainsWeekly) || 0,
      };
      const res = await calculateFood(data);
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
          Food Emissions Calculator
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Enter your weekly consumption in kg for each food category:
        </Typography>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2, mt: 2 }}>
          <TextField
            fullWidth
            label="Beef (kg/week)"
            type="number"
            value={formData.beefWeekly}
            onChange={(e) => handleChange('beefWeekly', e.target.value)}
            slotProps={{ htmlInput: { min: 0, step: '0.1' } }}
          />
          <TextField
            fullWidth
            label="Chicken (kg/week)"
            type="number"
            value={formData.chickenWeekly}
            onChange={(e) => handleChange('chickenWeekly', e.target.value)}
            slotProps={{ htmlInput: { min: 0, step: '0.1' } }}
          />
          <TextField
            fullWidth
            label="Fish (kg/week)"
            type="number"
            value={formData.fishWeekly}
            onChange={(e) => handleChange('fishWeekly', e.target.value)}
            slotProps={{ htmlInput: { min: 0, step: '0.1' } }}
          />
          <TextField
            fullWidth
            label="Dairy (kg/week)"
            type="number"
            value={formData.dairyWeekly}
            onChange={(e) => handleChange('dairyWeekly', e.target.value)}
            slotProps={{ htmlInput: { min: 0, step: '0.1' } }}
          />
          <TextField
            fullWidth
            label="Eggs (kg/week)"
            type="number"
            value={formData.eggsWeekly}
            onChange={(e) => handleChange('eggsWeekly', e.target.value)}
            slotProps={{ htmlInput: { min: 0, step: '0.1' } }}
          />
          <TextField
            fullWidth
            label="Vegetables (kg/week)"
            type="number"
            value={formData.vegetablesWeekly}
            onChange={(e) => handleChange('vegetablesWeekly', e.target.value)}
            slotProps={{ htmlInput: { min: 0, step: '0.1' } }}
          />
          <TextField
            fullWidth
            label="Fruits (kg/week)"
            type="number"
            value={formData.fruitsWeekly}
            onChange={(e) => handleChange('fruitsWeekly', e.target.value)}
            slotProps={{ htmlInput: { min: 0, step: '0.1' } }}
          />
          <TextField
            fullWidth
            label="Grains (kg/week)"
            type="number"
            value={formData.grainsWeekly}
            onChange={(e) => handleChange('grainsWeekly', e.target.value)}
            slotProps={{ htmlInput: { min: 0, step: '0.1' } }}
          />
        </Box>

        <Button
          fullWidth
          variant="contained"
          onClick={handleCalculate}
          disabled={loading}
          sx={{ mt: 3 }}
        >
          {loading ? <CircularProgress size={24} /> : 'Calculate Yearly Emissions'}
        </Button>

        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}

        {result && (
          <Box sx={{ mt: 3 }}>
            <Alert severity="success">
              <Typography variant="h6" gutterBottom>
                <strong>{result.totalEmissionsYearly} kg CO2e per year</strong>
              </Typography>

              <Divider sx={{ my: 2 }} />

              <Typography variant="subtitle2" gutterBottom>
                Breakdown by category:
              </Typography>
              <Stack spacing={0.5}>
                {Object.entries(result.breakdown).map(([category, emissions]) => (
                  <Typography variant="body2" key={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}: <strong>{emissions}</strong> kg CO2e/year
                  </Typography>
                ))}
              </Stack>
            </Alert>
          </Box>
        )}
      </Paper>
    </Box>
  );
}
