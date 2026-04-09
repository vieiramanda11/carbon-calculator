# Carbon Footprint App

A full-stack carbon footprint tracking application.


## Prerequisites

- Node.js (v18 or higher)
- pnpm

## Getting Started

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
pnpm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Start the development server:
```bash
pnpm dev
```

The backend will be running at `http://localhost:3001`

5. Run tests:
```bash
pnpm test
```

6. Run tests with coverage:
```bash
pnpm test:coverage
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
pnpm install
```

3. Create a `.env.local` file based on `.env.local.example`:
```bash
cp .env.local.example .env.local
```

4. Start the development server:
```bash
pnpm dev
```

The frontend will be running at `http://localhost:3000`

## API Endpoints

### Health Check
- **GET** `/api/health` - Check server status

### Carbon Footprint — Travel
- **POST** `/api/carbon/travel` - Calculate CO2 emissions for a trip

Request body:
```json
{
  "vehicleType": "gasoline_car",
  "distance": 100,
  "unit": "km"
}
```

Valid `vehicleType` values: `gasoline_car`, `electric_car`, `bus`, `train`, `plane`  
Valid `unit` values: `km`, `miles`

Response:
```json
{
  "vehicleType": "gasoline_car",
  "distance": 100,
  "unit": "km",
  "emissions": 17.12,
  "emissionsFactor": 0.1712
}
```

### Carbon Footprint — Food
- **POST** `/api/carbon/food` - Calculate yearly CO2 emissions based on weekly food consumption

Request body (all fields in kg/week):
```json
{
  "beefWeekly": 0.5,
  "chickenWeekly": 0.3,
  "fishWeekly": 0.2,
  "dairyWeekly": 1.0,
  "eggsWeekly": 0.2,
  "vegetablesWeekly": 1.0,
  "fruitsWeekly": 0.5,
  "grainsWeekly": 0.8
}
```

Response:
```json
{
  "totalEmissionsYearly": 312.4,
  "breakdown": {
    "beef": 136.5,
    "chicken": 28.1,
    "fish": 18.7,
    "dairy": 48.8,
    "eggs": 6.8,
    "vegetables": 5.2,
    "fruits": 3.9,
    "grains": 64.4
  }
}
```