-- Supabase Schema

-- Schedules Table
CREATE TABLE IF NOT EXISTS schedules (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  medicine_name TEXT NOT NULL,
  dosage TEXT NOT NULL,
  schedule_time TIME NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Logs Table for Sensor Feed
CREATE TABLE IF NOT EXISTS logs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  event_type TEXT NOT NULL, -- 'face_id', 'pill_drop', 'pill_pickup', 'system'
  status TEXT NOT NULL, -- 'confirmed', 'detected', 'verified', 'online', 'offline'
  details TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Inventory Table
CREATE TABLE IF NOT EXISTS inventory (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  item_name TEXT UNIQUE NOT NULL, -- 'pills'
  quantity INTEGER DEFAULT 0,
  max_quantity INTEGER DEFAULT 100
);

-- Settings Table for Expert System Rules
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL
);

-- Seed Data (Optional)
INSERT INTO inventory (item_name, quantity, max_quantity) 
VALUES ('pills', 45, 100)
ON CONFLICT (item_name) DO NOTHING;

INSERT INTO settings (key, value)
VALUES ('missed_dose_action', '"notification"') -- or "call"
ON CONFLICT (key) DO NOTHING;
