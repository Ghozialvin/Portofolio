-- ==============================================================================
-- CONTENT UPDATE (Dec 2026): Selidiki Pedia as a freelance / client project
-- Before running: upload the cover image to Storage -> portfolio-assets -> projects
--   as selidiki-pedia.webp (or set the image later via Admin -> Projects -> Edit).
-- Then paste the whole file into Supabase -> SQL Editor -> Run. Safe to run again.
-- ==============================================================================

-- 1. New columns (same as migration 20261214000000)
ALTER TABLE public.projects
    ADD COLUMN IF NOT EXISTS is_client_work BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN IF NOT EXISTS client_name TEXT NOT NULL DEFAULT '';

-- 2. The project (sort_order 0 = shown first)
INSERT INTO public.projects (id, title, category, description, image_url, project_url, github_url, tags, is_featured, is_client_work, client_name, sort_order) VALUES
(
    '20000000-0000-0000-0000-000000000006',
    'Selidiki Pedia: Interactive PBL E-LKPD with AI Guide',
    'Web App & AI in Education',
    'Freelance client project: an interactive e-LKPD (digital student worksheet) platform for high-school science, built on Problem-Based Learning. Students investigate real-world problems, submit their reasoning, then revise and reflect, while an AI guide coaches them with questions instead of handing out answers. Includes student accounts with administrator approval, worksheet flows, and an in-app guide.',
    'projects/selidiki-pedia.webp',
    'https://selidikipedia.com',
    '',
    ARRAY['React', 'AI Guide', 'Problem-Based Learning', 'EdTech', 'Web App'],
    true,
    true,
    'Education client',
    0
)
ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    category = EXCLUDED.category,
    description = EXCLUDED.description,
    image_url = EXCLUDED.image_url,
    project_url = EXCLUDED.project_url,
    github_url = EXCLUDED.github_url,
    tags = EXCLUDED.tags,
    is_featured = EXCLUDED.is_featured,
    is_client_work = EXCLUDED.is_client_work,
    client_name = EXCLUDED.client_name,
    sort_order = EXCLUDED.sort_order;

-- 3. Check: Selidiki Pedia first, with is_client_work = true
SELECT sort_order, title, is_client_work, client_name, image_url FROM public.projects ORDER BY sort_order;
