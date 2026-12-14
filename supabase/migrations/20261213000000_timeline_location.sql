-- Adds a location column to the timeline (e.g. "East Java", "Bandar Lampung").
ALTER TABLE public.education_timeline
    ADD COLUMN IF NOT EXISTS location TEXT NOT NULL DEFAULT '';
