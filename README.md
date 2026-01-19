# Caregiver Command Center

A full-stack dashboard for managing a smart pill dispenser.

## Features
- **Real-Time Status**: Monitors device connectivity via MQTT (Simulated).
- **Live Sensor Feed**: Shows Face ID, Pill Drop, and Pickup events.
- **Inventory Tracking**: Visual gauge of pill levels.
- **Scheduling**: Manage medication times and dosages.
- **Expert System**: Configure missed dose alerts (Notification vs Call).

## Prerequisites
- Node.js installed.
- (Optional) Supabase account for real database persistence.

## Project Structure
- `client/`: React + Vite frontend.
- `server/`: Node.js + Express backend.

## Quick Start (Mock Mode)

1. **Install Dependencies**
   ```bash
   # Server
   cd server
   npm install

   # Client
   cd ../client
   npm install
   ```

2. **Start the Backend**
   Runs on http://localhost:3000
   ```bash
   cd server
   npm run dev
   ```
   *Note: If no Supabase credentials are provided in `.env`, it defaults to an In-Memory Mock Database automatically.*

3. **Start the Frontend**
   Runs on http://localhost:5173
   ```bash
   cd client
   npm run dev
   ```

4. **Experience the Simulation**
   - The dashboard will show the system as "ONLINE".
   - Every few seconds, random "Face ID" or "Pill Drop" events will appear in the Live Feed.
   - You can manually trigger "Remote Dispense" to see the inventory decrease and a log entry appear.

## Supabase Setup (Optional)
To use a real database:
1. Create a project on Supabase.
2. Run the SQL from `server/schema.sql` in the Supabase SQL Editor.
3. Add your credentials to `server/.env`:
   ```
   SUPABASE_URL=your_project_url
   SUPABASE_ANON_KEY=your_anon_key
   ```
4. Restart the server.

## Technologies
- **Frontend**: React, Vite, Lucide Icons, Modern CSS (Glassmorphism).
- **Backend**: Node.js, Express.
- **Data**: In-Memory Mock or Supabase (PostgreSQL).
- **IoT Simulation**: Mock MQTT service included.
