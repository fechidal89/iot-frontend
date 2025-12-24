# IoT Frontend Admin Dashboard

## Project Overview

- **Stack:** React + TypeScript + Vite
- **Purpose:** Minimal setup for a React app with HMR, ESLint, and modular structure for office/booking management.
- **Key Directories:**
  - `src/components/`: Reusable UI components (e.g., `CreateBookingForm.tsx`, `Layout.tsx`)
  - `src/pages/`: Top-level route pages (e.g., `BookingsPage.tsx`, `OfficesPage.tsx`)
  - `src/services/api.ts`: Centralized API calls
  - `src/hooks/`: Custom React hooks for data fetching and mutations
  - `src/types/dto.ts`: TypeScript DTOs for API data

## Setup

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd iot-frontend
```

### 2. Configure the `.env` file

Copy `.env.example` to `.env` and fill in your backend API URL and API key:

```bash
cp .env.example .env
```

Edit `.env`:

```
VITE_API_URL=https://your-backend-api-url:3000
VITE_API_KEY=your-api-key (same as the backend)
```
## Production Deployment with Docker Compose

### 1. Ensure Docker and Docker Compose are installed.

### 2. Build and run the app

```bash
docker compose up --build
```

- This will:
  - Build the React app using a multi-stage Dockerfile.
  - Serve the static files with Nginx.
  - Expose the app on port 8080 (see `docker-compose.yml`).

### 3. Access the app

Open [http://localhost:8080](http://localhost:8080) in your browser.

## Development

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

- The app will be available at [http://localhost:5173](http://localhost:5173) (or as indicated in the terminal). Remember edit the .env file backend for CORS proposed. In this case, set the FRONTEND_PORT=5173.

### Linting

Run ESLint to check code quality and lint errors:

```bash
npm run lint
```

- ESLint uses the configuration in `eslint.config.js` and TypeScript settings.

## Project Conventions

- **Hooks:**  
  - Naming: `useX` for data (e.g., `useBookings`), `useCreateX` for mutations (e.g., `useCreateBooking`)
  - Always return `{ data, isLoading, error, ...mutateFns }`
- **Components:**  
  - Keep presentational and container logic separate when possible
  - Use props for data and callbacks
- **API:**  
  - All API endpoints and logic in `src/services/api.ts`
  - Types for API data in `src/types/dto.ts`
