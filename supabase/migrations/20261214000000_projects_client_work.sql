-- Marks freelance / client projects (badge "Freelance · Client" + "Client Work" filter tab).
ALTER TABLE public.projects
    ADD COLUMN IF NOT EXISTS is_client_work BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN IF NOT EXISTS client_name TEXT NOT NULL DEFAULT '';
