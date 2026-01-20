-- Add photo_url column to leads table for client photo uploads
ALTER TABLE leads ADD COLUMN IF NOT EXISTS photo_url TEXT;

-- Add a comment explaining the column
COMMENT ON COLUMN leads.photo_url IS 'Optional URL to photo of electrical setup uploaded by client';
