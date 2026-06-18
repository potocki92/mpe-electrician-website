-- Create analytics_events table for first-party page/interaction tracking.
-- Mapped from TrackEventWithGeo in lib/analytics/server/analytics.server.ts.
CREATE TABLE IF NOT EXISTS analytics_events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  event_type TEXT NOT NULL,
  page TEXT,
  device TEXT CHECK (device IN ('mobile', 'desktop')),
  session_id TEXT,
  country TEXT,
  region TEXT,
  city TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security. Writes happen only via the service-role admin
-- client (createAdminClient), which bypasses RLS, so no public policy is needed.
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;

-- Allow the service role to read events (admin dashboard queries).
CREATE POLICY "Allow service role to read analytics" ON analytics_events
  FOR SELECT
  USING (true);

-- Indexes for the most common dashboard aggregations.
CREATE INDEX IF NOT EXISTS analytics_events_created_at_idx
  ON analytics_events (created_at DESC);
CREATE INDEX IF NOT EXISTS analytics_events_event_type_idx
  ON analytics_events (event_type);
CREATE INDEX IF NOT EXISTS analytics_events_session_id_idx
  ON analytics_events (session_id);

COMMENT ON TABLE analytics_events IS 'First-party analytics events (page views, CTA clicks, form submits, server events).';
