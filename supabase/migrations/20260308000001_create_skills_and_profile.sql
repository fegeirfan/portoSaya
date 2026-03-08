-- Create skills table
CREATE TABLE IF NOT EXISTS skills (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  highlight BOOLEAN DEFAULT false,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create profile table for hero and contact info
CREATE TABLE IF NOT EXISTS profile (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT,
  role TEXT,
  description TEXT,
  email TEXT,
  whatsapp TEXT,
  location TEXT,
  avatar_url TEXT,
  social_links JSONB DEFAULT '[]'::jsonb,
  hero_badge TEXT,
  hero_heading_line1 TEXT,
  hero_heading_line2 TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert initial profile data if not exists
INSERT INTO profile (id, full_name, role, email)
SELECT gen_random_uuid(), 'Admin', 'Fullstack Developer', 'hello@devportfolio.id'
WHERE NOT EXISTS (SELECT 1 FROM profile);

-- Enable RLS
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE profile ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Allow public read access on skills" ON skills FOR SELECT USING (true);
CREATE POLICY "Allow public read access on profile" ON profile FOR SELECT USING (true);

-- Authenticated full access (for admin)
CREATE POLICY "Allow all for authenticated on skills" ON skills FOR ALL TO authenticated USING (true);
CREATE POLICY "Allow all for authenticated on profile" ON profile FOR ALL TO authenticated USING (true);
