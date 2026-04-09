'use client';

import { useState } from 'react';
import { Container, Typography, Box, Tabs, Tab } from '@mui/material';
import { TravelCalculator } from '@/components/TravelCalculator';
import { FoodCalculator } from '@/components/FoodCalculator';

export default function Home() {
  const [tab, setTab] = useState(0);

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Typography variant="h3" align="center" gutterBottom>
          Carbon Footprint Calculator
        </Typography>
        <Typography variant="body1" align="center" color="text.secondary" sx={{ mb: 3 }}>
          Calculate your personal carbon emissions from travel and food
        </Typography>

        <Tabs
          value={tab}
          onChange={(_e, newValue) => setTab(newValue)}
          centered
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label="Travel" />
          <Tab label="Food" />
        </Tabs>

        {tab === 0 && <TravelCalculator />}
        {tab === 1 && <FoodCalculator />}
      </Box>
    </Container>
  );
}
