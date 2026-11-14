-- ==============================================================================
-- MOHAMED AHMED PORTFOLIO & CMS — SUPABASE POSTGRESQL SCHEMA & SECURITY POLICIES
-- ==============================================================================
-- How to apply:
-- 1. Open your Supabase Dashboard: https://supabase.com/dashboard
-- 2. Select your Project -> SQL Editor
-- 3. Paste this entire script and click "Run"
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS public.categories (
    id TEXT PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    label JSONB NOT NULL DEFAULT '{"en": "", "ar": ""}'::jsonb,
    description JSONB DEFAULT '{"en": "", "ar": ""}'::jsonb,
    order_index INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. PROJECTS TABLE
CREATE TABLE IF NOT EXISTS public.projects (
    id TEXT PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    category TEXT REFERENCES public.categories(id) ON DELETE SET NULL,
    status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('published', 'draft')),
    featured BOOLEAN NOT NULL DEFAULT false,
    order_index INTEGER NOT NULL DEFAULT 0,
    name JSONB NOT NULL DEFAULT '{"en": "", "ar": ""}'::jsonb,
    tagline JSONB NOT NULL DEFAULT '{"en": "", "ar": ""}'::jsonb,
    description JSONB NOT NULL DEFAULT '{"en": "", "ar": ""}'::jsonb,
    role JSONB DEFAULT '{"en": "", "ar": ""}'::jsonb,
    problem JSONB DEFAULT '{"en": "", "ar": ""}'::jsonb,
    solution JSONB DEFAULT '{"en": "", "ar": ""}'::jsonb,
    features JSONB DEFAULT '{"en": [], "ar": []}'::jsonb,
    tech TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    demo TEXT NOT NULL DEFAULT '#',
    github TEXT DEFAULT '',
    additional_links JSONB DEFAULT '[]'::jsonb,
    image TEXT NOT NULL,
    gallery TEXT[] DEFAULT ARRAY[]::TEXT[],
    video_url TEXT DEFAULT '',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. EXPERIENCES TABLE
CREATE TABLE IF NOT EXISTS public.experiences (
    id TEXT PRIMARY KEY,
    date JSONB NOT NULL DEFAULT '{"en": "", "ar": ""}'::jsonb,
    role JSONB NOT NULL DEFAULT '{"en": "", "ar": ""}'::jsonb,
    org JSONB NOT NULL DEFAULT '{"en": "", "ar": ""}'::jsonb,
    text JSONB NOT NULL DEFAULT '{"en": "", "ar": ""}'::jsonb,
    highlight BOOLEAN DEFAULT false,
    order_index INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. SKILLS TABLE
CREATE TABLE IF NOT EXISTS public.skills (
    id TEXT PRIMARY KEY,
    "group" JSONB NOT NULL DEFAULT '{"en": "", "ar": ""}'::jsonb,
    items TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    order_index INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. PROFILE TABLE
CREATE TABLE IF NOT EXISTS public.profile (
    id TEXT PRIMARY KEY DEFAULT 'main',
    full_name JSONB NOT NULL DEFAULT '{"en": "", "ar": ""}'::jsonb,
    roles JSONB NOT NULL DEFAULT '{"en": [], "ar": []}'::jsonb,
    greeting_prefix JSONB NOT NULL DEFAULT '{"en": "", "ar": ""}'::jsonb,
    line1 JSONB NOT NULL DEFAULT '{"en": "", "ar": ""}'::jsonb,
    line2 JSONB NOT NULL DEFAULT '{"en": "", "ar": ""}'::jsonb,
    line3 JSONB NOT NULL DEFAULT '{"en": "", "ar": ""}'::jsonb,
    intro JSONB NOT NULL DEFAULT '{"en": "", "ar": ""}'::jsonb,
    motto JSONB NOT NULL DEFAULT '{"en": "", "ar": ""}'::jsonb,
    location JSONB NOT NULL DEFAULT '{"en": "", "ar": ""}'::jsonb,
    story_title JSONB NOT NULL DEFAULT '{}'::jsonb,
    story_paragraphs JSONB NOT NULL DEFAULT '{}'::jsonb,
    story_quote JSONB NOT NULL DEFAULT '{"en": "", "ar": ""}'::jsonb,
    facts JSONB NOT NULL DEFAULT '[]'::jsonb,
    email TEXT DEFAULT '',
    phone TEXT DEFAULT '',
    whatsapp TEXT DEFAULT '',
    github TEXT DEFAULT '',
    linkedin TEXT DEFAULT '',
    portrait_url TEXT DEFAULT '',
    studio_url TEXT DEFAULT '',
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. SITE SETTINGS TABLE
CREATE TABLE IF NOT EXISTS public.site_settings (
    id TEXT PRIMARY KEY DEFAULT 'current',
    site_title TEXT NOT NULL,
    seo_description TEXT NOT NULL,
    author TEXT NOT NULL,
    theme_color TEXT DEFAULT '#141620',
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

-- Enable RLS on all tables
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- Public can READ published projects
CREATE POLICY "Public can view published projects"
    ON public.projects FOR SELECT
    USING (status = 'published');

-- Authenticated admins can SELECT all projects (including drafts)
CREATE POLICY "Admins can view all projects"
    ON public.projects FOR SELECT
    TO authenticated
    USING (true);

-- Authenticated admins can INSERT projects
CREATE POLICY "Admins can insert projects"
    ON public.projects FOR INSERT
    TO authenticated
    WITH CHECK (true);

-- Authenticated admins can UPDATE projects
CREATE POLICY "Admins can update projects"
    ON public.projects FOR UPDATE
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- Authenticated admins can DELETE projects
CREATE POLICY "Admins can delete projects"
    ON public.projects FOR DELETE
    TO authenticated
    USING (true);

-- Categories policies
CREATE POLICY "Public can view categories" ON public.categories FOR SELECT USING (true);
CREATE POLICY "Admins can manage categories" ON public.categories FOR ALL TO authenticated USING (true);

-- Experiences policies
CREATE POLICY "Public can view experiences" ON public.experiences FOR SELECT USING (true);
CREATE POLICY "Admins can manage experiences" ON public.experiences FOR ALL TO authenticated USING (true);

-- Skills policies
CREATE POLICY "Public can view skills" ON public.skills FOR SELECT USING (true);
CREATE POLICY "Admins can manage skills" ON public.skills FOR ALL TO authenticated USING (true);

-- Profile policies
CREATE POLICY "Public can view profile" ON public.profile FOR SELECT USING (true);
CREATE POLICY "Admins can update profile" ON public.profile FOR ALL TO authenticated USING (true);

-- Site Settings policies
CREATE POLICY "Public can view settings" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "Admins can update settings" ON public.site_settings FOR ALL TO authenticated USING (true);

-- ==============================================================================
-- STORAGE BUCKET CONFIGURATION
-- ==============================================================================
-- Create 'portfolio-media' bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('portfolio-media', 'portfolio-media', true)
ON CONFLICT (id) DO NOTHING;

-- Public read access on portfolio-media bucket
CREATE POLICY "Public can view portfolio media"
    ON storage.objects FOR SELECT
    USING (bucket_id = 'portfolio-media');

-- Authenticated admins can upload media
CREATE POLICY "Admins can upload portfolio media"
    ON storage.objects FOR INSERT
    TO authenticated
    WITH CHECK (bucket_id = 'portfolio-media');

-- Authenticated admins can delete media
CREATE POLICY "Admins can delete portfolio media"
    ON storage.objects FOR DELETE
    TO authenticated
    USING (bucket_id = 'portfolio-media');

