-- Drop existing policies that might be restrictive
DROP POLICY IF EXISTS "Allow public read access on skills" ON skills;
DROP POLICY IF EXISTS "Allow public read access on profile" ON profile;
DROP POLICY IF EXISTS "Allow all for authenticated on skills" ON skills;
DROP POLICY IF EXISTS "Allow all for authenticated on profile" ON profile;
DROP POLICY IF EXISTS "public read access" ON projects;
DROP POLICY IF EXISTS "authenticated full access" ON projects;

-- Create more permissive policies for anon (temporary fix)
-- For projects
CREATE POLICY "Enable all for anon on projects" ON projects FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "Enable all for authenticated on projects" ON projects FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- For skills
CREATE POLICY "Enable all for anon on skills" ON skills FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "Enable all for authenticated on skills" ON skills FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- For profile
CREATE POLICY "Enable all for anon on profile" ON profile FOR ALL TO anon USING (true) WITH CHECK (true);
CREATE POLICY "Enable all for authenticated on profile" ON profile FOR ALL TO authenticated USING (true) WITH CHECK (true);
