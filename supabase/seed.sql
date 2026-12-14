-- ==============================================================================
-- SUPABASE POSTGRESQL INITIAL SEED: my-webporto-rect
-- Version: seed.sql
-- ==============================================================================

-- 1. SEED PROFILE
INSERT INTO public.profile (
    id,
    full_name,
    headline,
    bio_intro,
    bio_about,
    email,
    github_url,
    linkedin_url,
    instagram_url,
    hero_image_url,
    about_image_url,
    cv_url,
    is_available_for_hire
) VALUES (
    '00000000-0000-0000-0000-000000000001',
    'Ghozi Alvin Karim',
    'Data Enthusiast & Machine Learning Practitioner',
    'I am interested in Data Science, Data Analyst, Business Intelligence Analytics, and Risk Data Analyst. I have a strong passion for life and learning, and am determined to become a dedicated individual who will contribute positively to society and the industry in the future.',
    'A Data Science graduate from the Sumatra Institute of Technology with experience in data science, data analytics, business intelligence. I have worked on projects and academic assignments emphasizing end-to-end data processing, predictive model, and data-driven insights. I am currently focused on a long-term career as a Data Analyst, Data Scientist, Business Intelligence, and Risk Data Analyst.',
    'ghozialvin374@gmail.com',
    'https://github.com/Ghozialvin?tab=repositories',
    'https://www.linkedin.com/in/ghozi-alvin-934b14266/',
    'https://www.instagram.com/gallvns__/',
    'profile/introduction-photo.webp',
    'profile/about-photo.webp',
    'documents/CV_Ghozi_Alvin.pdf',
    true
)
ON CONFLICT (id) DO NOTHING;

-- 2. SEED FOCUS AREAS (HERO SUMMARY)
INSERT INTO public.focus_areas (id, domain, skills_summary, sort_order) VALUES
('10000000-0000-0000-0000-000000000001', 'Data Science', 'Machine Learning & Deep Learning', 1),
('10000000-0000-0000-0000-000000000002', 'Data Analyst', 'Power BI, Tableau, Python, R', 2),
('10000000-0000-0000-0000-000000000003', 'Data Engineering', 'ETL, PySpark, SQL, Big Data', 3)
ON CONFLICT (id) DO NOTHING;

-- 3. SEED PROJECTS
INSERT INTO public.projects (id, title, category, description, image_url, project_url, github_url, tags, is_featured, sort_order) VALUES
(
    '20000000-0000-0000-0000-000000000001',
    'Beach Waste Detection',
    'Deep Learning, Object Detection & Computer Vision',
    'Developed an object detection model using Detectron2 to identify and classify plastic waste on beaches for environmental monitoring.',
    'projects/beach-waste-detection.webp',
    'https://github.com/Ghozialvin/Beach-Litter-With-Detector2',
    'https://github.com/Ghozialvin/Beach-Litter-With-Detector2',
    ARRAY['Detectron2', 'Computer Vision', 'PyTorch', 'Object Detection'],
    true,
    1
),
(
    '20000000-0000-0000-0000-000000000002',
    'Clustering Analysis of Population Density',
    'Machine Learning & Clustering',
    'Implemented DBSCAN algorithm to cluster population density data in Muara Enim Regency for spatial analysis and visualization of density areas.',
    'projects/hotspot-clustering-dbscan.webp',
    'https://github.com/Ghozialvin/Clustering-population-With-DBSCAN',
    'https://github.com/Ghozialvin/Clustering-population-With-DBSCAN',
    ARRAY['Python', 'DBSCAN', 'Clustering', 'Spatial Analytics', 'Pandas'],
    true,
    2
),
(
    '20000000-0000-0000-0000-000000000003',
    'AI Form Correction',
    'Machine Learning, Computer Vision & UI Automation',
    'Created a smart form validation system using machine learning and Prototype to auto-detect and correct user input errors in real-time.',
    'projects/ai-form-correction.webp',
    'https://github.com/Ghozialvin/ENDURA',
    'https://github.com/Ghozialvin/ENDURA',
    ARRAY['Machine Learning', 'Computer Vision', 'UI Automation', 'Python'],
    true,
    3
),
(
    '20000000-0000-0000-0000-000000000004',
    'Interactive Dashboard',
    'Visualization & Dashboard',
    'Built an interactive prototype dashboard using React.js to visualize excel data in a clear and user-friendly way.',
    'projects/interactive-dashboard.webp',
    'https://jenaka-dashboard-report.netlify.app/',
    'https://github.com/Ghozialvin',
    ARRAY['React.js', 'Dashboard', 'Data Visualization', 'UI/UX'],
    true,
    4
),
(
    '20000000-0000-0000-0000-000000000005',
    'Clustering Hotspot with ST-DBSCAN Deployment',
    'Machine Learning, Clustering, Visualization & Dashboard',
    'Developed a web-based application using ST-DBSCAN to analyze and cluster forest fire hotspot data in South Sumatra, with interactive visualization and parameter optimization.',
    'projects/stdbscan-deployment.webp',
    'https://github.com/Ghozialvin/Deploy-ST-DBSCAN',
    'https://github.com/Ghozialvin/Deploy-ST-DBSCAN',
    ARRAY['ST-DBSCAN', 'Streamlit', 'Spatial Data', 'Hotspot Analysis', 'Deployment'],
    true,
    5
)
ON CONFLICT (id) DO NOTHING;

-- Requires migration 20261214000000_projects_client_work.sql (client columns).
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
ON CONFLICT (id) DO NOTHING;

-- 4. SEED CERTIFICATES
INSERT INTO public.certificates (id, title, issuer, issue_date, image_url, credential_url, category, sort_order) VALUES
('30000000-0000-0000-0000-000000000001', 'Belajar Dasar Data Science', 'Dicoding Indonesia', '26 September, 2024', 'certificates/certificate-01.webp', '#!', 'Certification', 1),
('30000000-0000-0000-0000-000000000002', 'Preparation Course for Azure AI Fundamentals (AI-900)', 'Microsoft / Digitalent', '02 June, 2025', 'certificates/certificate-02.webp', '#!', 'Certification', 2),
('30000000-0000-0000-0000-000000000003', 'Machine Learning (Fresh Graduate Academy)', 'Kominfo / Digitalent', '20 August, 2025', 'certificates/certificate-03.webp', '#!', 'Certification', 3),
('30000000-0000-0000-0000-000000000004', 'Pengantar Machine Learning dengan Python', 'Dicoding Indonesia', '18 July, 2025', 'certificates/certificate-04.webp', '#!', 'Certification', 4),
('30000000-0000-0000-0000-000000000005', 'Sales Spike Business Case Overview', 'RevoU', '18 September, 2025', 'certificates/certificate-05.webp', '#!', 'Certification', 5),
('30000000-0000-0000-0000-000000000006', 'Spike SKU Feature Design', 'RevoU', '02 September, 2025', 'certificates/certificate-06.webp', '#!', 'Certification', 6),
('30000000-0000-0000-0000-000000000007', 'Lab Assistant for SD2104 Data Structures', 'ITERA', '2023 / 2024', 'certificates/certificate-07.webp', '#!', 'Lab Assistant', 7),
('30000000-0000-0000-0000-000000000008', 'Lab Assistant for SD2201 Function-Oriented Programming', 'ITERA', '2023 / 2024', 'certificates/certificate-08.webp', '#!', 'Lab Assistant', 8),
('30000000-0000-0000-0000-000000000009', 'Lab Assistant for Big Data Analysis Course', 'ITERA', '2024 / 2025', 'certificates/certificate-09.webp', '#!', 'Lab Assistant', 9),
('30000000-0000-0000-0000-000000000010', 'Lab Assistant for Spatial Data Analysis Course', 'ITERA', '2024 / 2025', 'certificates/certificate-10.webp', '#!', 'Lab Assistant', 10)
ON CONFLICT (id) DO NOTHING;

-- 5. SEED EDUCATION & EXPERIENCE TIMELINE
-- Requires migration 20261213000000_timeline_location.sql (location column).
INSERT INTO public.education_timeline (id, category, title, institution, period, description, icon_type, sort_order) VALUES
(
    '40000000-0000-0000-0000-000000000001',
    'education',
    'Bachelor of Data Science',
    'Institut Teknologi Sumatera (ITERA)',
    '2021 - 2025',
    'Graduated with honors. Deepened concepts of AI, database engineering, and cloud computing. Researched spatial data clustering with ST-DBSCAN for forest fire hotspot mitigation in Sumatra.',
    'academic',
    1
),
(
    '40000000-0000-0000-0000-000000000002',
    'assistant',
    'Teaching & Laboratory Assistant',
    'ITERA Data Science Laboratory',
    '2023 - 2025',
    'Mentored 150+ students in practical sessions for Data Structures, Functional Programming, Big Data Analysis, and Spatial Data Analytics using Python, PySpark, Pandas, and Scikit-learn.',
    'assistant',
    2
),
(
    '40000000-0000-0000-0000-000000000003',
    'project',
    'Applied Research & Machine Learning Projects',
    'Academic & Independent Portfolio',
    '2023 - 2025',
    'Engineered beach waste object detection using YOLOv5 & Detectron2, built interactive analytics dashboards with Streamlit and React, and deployed clustering models for geospatial data.',
    'project',
    3
),
(
    '40000000-0000-0000-0000-000000000004',
    'organization',
    'Organizational Leadership & Community Service',
    'HMSD ITERA & Bina Desa',
    '2022 - 2024',
    'Chief Organizer for Data Science Anniversary, Head of Field Division for ITERA Data Scientist Week, and active technology volunteer for rural community empowerment.',
    'organization',
    4
)
ON CONFLICT (id) DO NOTHING;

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
ON CONFLICT (id) DO NOTHING;

-- 6. SEED SKILLS & TOOLS
INSERT INTO public.skills (id, name, category, icon_slug, brand_color, sort_order, is_active) VALUES
('50000000-0000-0000-0000-000000000001', 'Python', 'Programming', 'logos:python', '#3776AB', 1, true),
('50000000-0000-0000-0000-000000000002', 'PostgreSQL', 'Database', 'logos:postgresql', '#336791', 2, true),
('50000000-0000-0000-0000-000000000003', 'MySQL', 'Database', 'logos:mysql-icon', '#4479A1', 3, true),
('50000000-0000-0000-0000-000000000004', 'MongoDB', 'Database', 'logos:mongodb-icon', '#47A248', 4, true),
('50000000-0000-0000-0000-000000000005', 'AWS', 'Cloud', 'logos:aws', '#FF9900', 5, true),
('50000000-0000-0000-0000-000000000006', 'Google Cloud', 'Cloud', 'logos:google-cloud', '#4285F4', 6, true),
('50000000-0000-0000-0000-000000000007', 'React', 'Frontend', 'logos:react', '#61DAFB', 7, true),
('50000000-0000-0000-0000-000000000008', 'Node.js', 'Backend', 'logos:nodejs-icon', '#339933', 8, true),
('50000000-0000-0000-0000-000000000009', 'R / RStudio', 'Data Science', 'devicon:rstudio', '#276DC3', 9, true),
('50000000-0000-0000-0000-000000000010', 'DBeaver', 'Tools', 'devicon:dbeaver', '#5E7A92', 10, true),
('50000000-0000-0000-0000-000000000011', 'PHP', 'Backend', 'logos:php', '#777BB4', 11, true),
('50000000-0000-0000-0000-000000000012', 'Apache Hadoop', 'Big Data', 'logos:hadoop', '#66CCFF', 12, true),
('50000000-0000-0000-0000-000000000013', 'Power BI', 'BI & Analytics', 'logos:microsoft-power-bi', '#F2C811', 13, true),
('50000000-0000-0000-0000-000000000014', 'Tableau', 'BI & Analytics', 'logos:tableau-icon', '#E97627', 14, true),
('50000000-0000-0000-0000-000000000015', 'Microsoft Office', 'Productivity', 'selfhst:microsoft-office', '#D83B01', 15, true)
ON CONFLICT (id) DO NOTHING;

