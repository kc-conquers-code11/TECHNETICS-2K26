-- Enable RLS for all tables
ALTER TABLE "enrollments" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "events" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "messages" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "rules" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "timeline" ENABLE ROW LEVEL SECURITY;

-- ==========================================
-- Policies for "events" table
-- ==========================================
-- Anyone can read events
CREATE POLICY "Enable read access for all users" ON "events"
  AS PERMISSIVE FOR SELECT
  USING (true);

-- ==========================================
-- Policies for "rules" table
-- ==========================================
-- Anyone can read rules
CREATE POLICY "Enable read access for all users" ON "rules"
  AS PERMISSIVE FOR SELECT
  USING (true);

-- ==========================================
-- Policies for "timeline" table
-- ==========================================
-- Anyone can read timeline
CREATE POLICY "Enable read access for all users" ON "timeline"
  AS PERMISSIVE FOR SELECT
  USING (true);

-- ==========================================
-- Policies for "enrollments" table
-- ==========================================
-- Anyone can insert an enrollment
CREATE POLICY "Enable insert for all users" ON "enrollments"
  AS PERMISSIVE FOR INSERT
  WITH CHECK (true);

-- If you have an admin role or want authenticated users to view enrollments:
-- CREATE POLICY "Enable read access for authenticated admins" ON "enrollments"
--   AS PERMISSIVE FOR SELECT
--   TO authenticated
--   USING (auth.uid() IN (SELECT id FROM admin_users));

-- ==========================================
-- Policies for "messages" table
-- ==========================================
-- Anyone can insert messages (contact form)
CREATE POLICY "Enable insert for all users" ON "messages"
  AS PERMISSIVE FOR INSERT
  WITH CHECK (true);

-- Typically only admins should read messages:
-- CREATE POLICY "Enable read access for admins" ON "messages"
--   AS PERMISSIVE FOR SELECT
--   TO authenticated
--   USING (auth.uid() IN (SELECT id FROM admin_users));
