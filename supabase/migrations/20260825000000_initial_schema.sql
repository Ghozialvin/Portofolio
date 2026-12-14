-- ==============================================================================
-- SUPABASE POSTGRESQL MIGRATION: Portfolio Content Management System
-- Version: 20260825000000_initial_schema.sql
-- ==============================================================================

-- 1. Helper Function: Automatic updated_at timestamp
CREATE OR REPLACE FUNCTION update_modified_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- ==============================================================================
-- 2. TABLE DEFINITIONS
-- ==============================================================================

-- 2.1 Profile & Bio (Single-row singleton)
CREATE TABLE IF NOT EXISTS public.profile (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL DEFAULT 'Ghozi Alvin Karim',
    headline TEXT NOT NULL DEFAULT 'Data Enthusiast & Machine Learning Practitioner',
    bio_intro TEXT NOT NULL DEFAULT 'I am interested in Data Science, Data Analyst, Business Intelligence Analytics, and Risk Data Analyst. I have a strong passion for learning and creating data-driven solutions.',
    bio_about TEXT NOT NULL DEFAULT 'A Data Science graduate from Sumatra Institute of Technology (ITERA) with experience in data science, analytics, business intelligence, and machine learning. Passionate about solving problems and creating data-driven solutions.',
    email TEXT NOT NULL DEFAULT 'ghozialvin374@gmail.com',
    github_url TEXT DEFAULT 'https://github.com/Ghozialvin?tab=repositories',
    linkedin_url TEXT DEFAULT 'https://www.linkedin.com/in/ghozi-alvin-934b14266/',
    instagram_url TEXT DEFAULT 'https://www.instagram.com/gallvns__/',
    hero_image_url TEXT DEFAULT '',
    about_image_url TEXT DEFAULT '',
    cv_url TEXT DEFAULT '',
    is_available_for_hire BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Trigger for profile updated_at
DROP TRIGGER IF EXISTS set_profile_timestamp ON public.profile;
CREATE TRIGGER set_profile_timestamp
    BEFORE UPDATE ON public.profile
    FOR EACH ROW
    EXECUTE FUNCTION update_modified_column();

-- 2.2 Focus Areas / Summary Cards (Hero 3 cards)
CREATE TABLE IF NOT EXISTS public.focus_areas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    domain TEXT NOT NULL,
    skills_summary TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2.3 Projects
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    image_url TEXT NOT NULL DEFAULT '',
    project_url TEXT DEFAULT '',
    github_url TEXT DEFAULT '',
    tags TEXT[] DEFAULT '{}',
    is_featured BOOLEAN DEFAULT true,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Trigger for projects updated_at
DROP TRIGGER IF EXISTS set_projects_timestamp ON public.projects;
CREATE TRIGGER set_projects_timestamp
    BEFORE UPDATE ON public.projects
    FOR EACH ROW
    EXECUTE FUNCTION update_modified_column();

-- 2.4 Certificates & Licenses
CREATE TABLE IF NOT EXISTS public.certificates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    issuer TEXT NOT NULL DEFAULT '',
    issue_date TEXT NOT NULL,
    image_url TEXT NOT NULL DEFAULT '',
    credential_url TEXT DEFAULT '#!',
    category TEXT NOT NULL DEFAULT 'Certification',
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2.5 Education, Teaching Assistant, & Experience Timeline
CREATE TABLE IF NOT EXISTS public.education_timeline (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category TEXT NOT NULL, -- 'education', 'assistant', 'project', 'organization'
    title TEXT NOT NULL,
    institution TEXT NOT NULL DEFAULT '',
    period TEXT NOT NULL,
    description TEXT NOT NULL,
    icon_type TEXT DEFAULT 'academic',
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2.6 Skills & Tools
CREATE TABLE IF NOT EXISTS public.skills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'Tools',
    icon_slug TEXT NOT NULL,
    brand_color TEXT NOT NULL DEFAULT '#8B5CF6',
    sort_order INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2.7 Contact Form Messages (Inbox)
CREATE TABLE IF NOT EXISTS public.contact_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    location TEXT DEFAULT '',
    budget TEXT DEFAULT '',
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2.8 Testimonials (Optional / Standby)
CREATE TABLE IF NOT EXISTS public.testimonials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    role_company TEXT NOT NULL,
    quote TEXT NOT NULL,
    message TEXT DEFAULT '',
    avatar_url TEXT DEFAULT '',
    is_visible BOOLEAN DEFAULT true,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ==============================================================================
-- 3. ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

-- Enable RLS on all tables
ALTER TABLE public.profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.focus_areas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.education_timeline ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

-- 3.1 Public Read (SELECT) for Content Tables (Anon & Authenticated)
CREATE POLICY "Allow public read on profile" ON public.profile FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Allow public read on focus_areas" ON public.focus_areas FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Allow public read on projects" ON public.projects FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Allow public read on certificates" ON public.certificates FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Allow public read on education_timeline" ON public.education_timeline FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Allow public read on skills" ON public.skills FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Allow public read on testimonials" ON public.testimonials FOR SELECT TO anon, authenticated USING (true);

-- 3.2 Admin Full Access (INSERT, UPDATE, DELETE) for Authenticated Users
-- Profile
CREATE POLICY "Admin insert profile" ON public.profile FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Admin update profile" ON public.profile FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL);
CREATE POLICY "Admin delete profile" ON public.profile FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);

-- Focus Areas
CREATE POLICY "Admin insert focus_areas" ON public.focus_areas FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Admin update focus_areas" ON public.focus_areas FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL);
CREATE POLICY "Admin delete focus_areas" ON public.focus_areas FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);

-- Projects
CREATE POLICY "Admin insert projects" ON public.projects FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Admin update projects" ON public.projects FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL);
CREATE POLICY "Admin delete projects" ON public.projects FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);

-- Certificates
CREATE POLICY "Admin insert certificates" ON public.certificates FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Admin update certificates" ON public.certificates FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL);
CREATE POLICY "Admin delete certificates" ON public.certificates FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);

-- Education Timeline
CREATE POLICY "Admin insert education_timeline" ON public.education_timeline FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Admin update education_timeline" ON public.education_timeline FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL);
CREATE POLICY "Admin delete education_timeline" ON public.education_timeline FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);

-- Skills
CREATE POLICY "Admin insert skills" ON public.skills FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Admin update skills" ON public.skills FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL);
CREATE POLICY "Admin delete skills" ON public.skills FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);

-- Testimonials
CREATE POLICY "Admin insert testimonials" ON public.testimonials FOR INSERT TO authenticated WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Admin update testimonials" ON public.testimonials FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL);
CREATE POLICY "Admin delete testimonials" ON public.testimonials FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);

-- 3.3 Contact Messages Policy (Public can INSERT, only Admin can SELECT/UPDATE/DELETE)
CREATE POLICY "Public can submit contact message" ON public.contact_messages FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Admin read contact messages" ON public.contact_messages FOR SELECT TO authenticated USING (auth.uid() IS NOT NULL);
CREATE POLICY "Admin update contact messages" ON public.contact_messages FOR UPDATE TO authenticated USING (auth.uid() IS NOT NULL);
CREATE POLICY "Admin delete contact messages" ON public.contact_messages FOR DELETE TO authenticated USING (auth.uid() IS NOT NULL);

-- ==============================================================================
-- 4. STORAGE BUCKET & POLICIES (portfolio-assets)
-- ==============================================================================

-- Create public storage bucket for images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'portfolio-assets',
    'portfolio-assets',
    true,
    5242880, -- 5MB limit
    ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'application/pdf']
)
ON CONFLICT (id) DO UPDATE SET
    public = true,
    file_size_limit = 5242880,
    allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'application/pdf'];

-- Storage bucket RLS policies
CREATE POLICY "Public read storage portfolio-assets"
ON storage.objects FOR SELECT TO anon, authenticated
USING (bucket_id = 'portfolio-assets');

CREATE POLICY "Admin insert storage portfolio-assets"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'portfolio-assets' AND auth.uid() IS NOT NULL);

CREATE POLICY "Admin update storage portfolio-assets"
ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id = 'portfolio-assets' AND auth.uid() IS NOT NULL);

CREATE POLICY "Admin delete storage portfolio-assets"
ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'portfolio-assets' AND auth.uid() IS NOT NULL);

