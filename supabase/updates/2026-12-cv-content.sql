-- ==============================================================================
-- CONTENT UPDATE (Dec 2026): About Me + Professional Experience from the CV
-- Paste the whole file into Supabase -> SQL Editor -> Run. Safe to run again.
-- ==============================================================================

-- 1. New column for the work location (same as migration 20261213000000)
ALTER TABLE public.education_timeline
    ADD COLUMN IF NOT EXISTS location TEXT NOT NULL DEFAULT '';

-- 2. About Me
UPDATE public.profile
SET bio_about = 'A Data Science graduate from the Sumatra Institute of Technology with experience in data science, data analytics, business intelligence. I have worked on projects and academic assignments emphasizing end-to-end data processing, predictive model, and data-driven insights. I am currently focused on a long-term career as a Data Analyst, Data Scientist, Business Intelligence, and Risk Data Analyst.'
WHERE id = '00000000-0000-0000-0000-000000000001';

-- 3. Professional Experience (one line in description = one bullet point)
INSERT INTO public.education_timeline (id, category, title, institution, location, period, description, icon_type, sort_order) VALUES
(
    '40000000-0000-0000-0000-000000000005',
    'work',
    'Data Analyst',
    'PT. Dwikarya Indonesia Mandiri',
    'East Java',
    'Sept 2026 - Present',
    E'Analyze the performance of weekly product marketing promotion programs across ASMO regions or depots in Sumatra and Java, while identifying performance trends and generating actionable insights for improvement.\nMonitor and track Lockorder programs across regions to support performance evaluation, data monitoring, and reporting.\nDevelop and manage dashboards to visualize the effectiveness of promotional programs and facilitate data-driven monitoring and decision-making.',
    'work',
    1
),
(
    '40000000-0000-0000-0000-000000000006',
    'freelance',
    'Freelance Data Analyst',
    'F&B Coffee Shop',
    'East Lampung',
    'Jul 2026',
    E'Conduct customer segmentation and purchasing behavior analysis to identify high-value and loyal customers.\nAnalyze sales trends, peak sales periods, product performance, and customer purchasing behavior to support business decision making.\nDeliver actionable insights via analytics dashboards using Google Looker, along with strategic recommendations to optimize products, promotional campaigns, and customer retention.',
    'freelance',
    2
),
(
    '40000000-0000-0000-0000-000000000007',
    'internship',
    'Project-Based Virtual Intern: ID/X Partners Data Scientist x Rakamin Academy',
    'ID/X Partner',
    'Jakarta',
    'Dec 2025',
    E'EDA, Pre-processing (Cleaning & feature engineering) to improve dataset quality, data understanding and business problems.\nDeveloping Machine Learning models to predict credit risk (loan default) and minimize potential financial losses.\nCompiling and translating insights from model predictions into data-driven recommendations to support decision-making.',
    'internship',
    3
),
(
    '40000000-0000-0000-0000-000000000008',
    'internship',
    'Project-Based Virtual Intern: Home Credit Indonesia Data Scientist x Rakamin Academy',
    'Home Credit Indonesia',
    'Jakarta',
    'Oct 2025',
    E'EDA to understand patterns, distributions, and key risk factors influencing customer credit behavior.\nBuilding a Logistic Regression model to predict the probability of customer default (credit default).\nDeveloping data-driven recommendations to support and optimize credit decisions.',
    'internship',
    4
),
(
    '40000000-0000-0000-0000-000000000009',
    'internship',
    'Internship Data Analyst PSDA',
    'Pekerjaan Umum & Perumahan Rakyat BBWSMS',
    'Bandar Lampung',
    'Jun 2024 - Jul 2024',
    E'Developing a data-driven hydrological monitoring system to support the digitalization of water resource management.\nCollecting and integrating four types of hydrological data along with supporting data sources.\nPerforming data cleaning, transformation (ETL), and validation for analysis and visualization purposes.\nDesigning and building an interactive, real-time dashboard integrated with the database to monitor river water levels and discharge using Power BI.',
    'internship',
    5
)
ON CONFLICT (id) DO UPDATE SET
    category = EXCLUDED.category,
    title = EXCLUDED.title,
    institution = EXCLUDED.institution,
    location = EXCLUDED.location,
    period = EXCLUDED.period,
    description = EXCLUDED.description,
    icon_type = EXCLUDED.icon_type,
    sort_order = EXCLUDED.sort_order;

-- 4. Check: should list 9 rows, the 5 new ones with their location
SELECT category, title, location, period FROM public.education_timeline ORDER BY created_at, sort_order;
