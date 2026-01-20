-- Create leads table for electrician website contact form submissions
CREATE TABLE IF NOT EXISTS leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  service_type TEXT NOT NULL,
  preferred_date DATE,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'completed', 'cancelled'))
);

-- Enable Row Level Security
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anonymous users to insert leads (public form submissions)
CREATE POLICY "Allow public to insert leads" ON leads
  FOR INSERT
  WITH CHECK (true);

-- Create policy to allow reading leads (for admin view - in production, you'd use proper auth)
-- For now, we allow service role to read all leads
CREATE POLICY "Allow service role to read all leads" ON leads
  FOR SELECT
  USING (true);

-- Create an index on created_at for faster queries
CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC);
