import React, { useEffect, useState } from "react";
import { ArrowUpRight, Briefcase, Code, ExternalLink, X } from "lucide-react";
import SectionHeading, { Container } from "./SectionHeading";
import { assetUrl } from "@/lib/assetUrl";
import { SkeletonImage } from "@/components/common/Skeleton";

const CLIENT_TAB = "Client Work";

const ClientBadge = ({ className = "" }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-3 py-1 text-xs font-semibold text-white shadow-lg shadow-emerald-900/30 ${className}`}
  >
    <Briefcase className="h-3.5 w-3.5" />
    Freelance · Client
  </span>
);

const ProjectsSection = ({ projects = [] }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState(null);

  const hasClientWork = projects.some((p) => p.is_client_work);
  const categories = [
    "All",
    ...(hasClientWork ? [CLIENT_TAB] : []),
    ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean))),
  ];

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : selectedCategory === CLIENT_TAB
        ? projects.filter((p) => p.is_client_work)
        : projects.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return undefined;
    const onKey = (e) => e.key === "Escape" && setActiveProject(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeProject]);

  const hasLiveUrl = (p) => p?.project_url && p.project_url !== p.github_url;

  return (
    <section id="projects" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          index="02"
          label="Portfolio"
          title="Selected"
          accent="Projects & Research"
          subtitle="A curated selection of freelance client work, machine learning models, computer vision systems, spatial clustering, and data analytics."
        />

        {/* Segmented filter */}
        {categories.length > 2 && (
          <div className="mb-10 flex justify-start md:justify-center overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="surface inline-flex shrink-0 md:shrink md:max-w-full md:flex-wrap md:justify-center gap-1 rounded-xl p-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    selectedCategory === cat
                      ? "bg-slate-900 text-white dark:bg-slate-700/80"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  {cat === CLIENT_TAB && <Briefcase className="mr-1.5 inline h-3.5 w-3.5 -translate-y-px" />}
                  {cat === "All" ? "All Projects" : cat}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Cards — last row is centred */}
        <div className="flex flex-wrap justify-center gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="surface group flex w-full flex-col rounded-2xl p-4 transition-colors hover:border-violet-500/40 md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                className="relative block aspect-[16/10] overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-800"
                aria-label={`Open ${project.title}`}
              >
                <SkeletonImage
                  src={assetUrl(project.image_url)}
                  alt=""
                  loading="lazy"
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover group-hover:scale-105"
                />
                <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                  {(project.tags || []).slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-slate-950/70 px-3 py-1 text-xs font-medium text-white backdrop-blur-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {project.is_client_work && <ClientBadge className="absolute bottom-3 left-3" />}
              </button>

              <h3 className="mt-4 px-1 text-lg font-semibold leading-snug text-slate-900 dark:text-white line-clamp-2">
                {project.title}
              </h3>
              <p className="mt-2 px-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">
                {project.description}
              </p>

              {project.tags?.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2 px-1">
                  {project.tags.slice(0, 5).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className={`mt-auto grid gap-3 pt-5 ${project.github_url ? "grid-cols-2" : "grid-cols-1"}`}>
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-violet-600 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
                >
                  View Project
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 transition-colors hover:border-violet-400 hover:text-violet-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-violet-500/50 dark:hover:text-white"
                  >
                    <Code className="h-4 w-4" />
                    GitHub
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </Container>

      {/* Case study modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-[60] flex items-start sm:items-center justify-center overflow-y-auto bg-slate-950/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
            className="relative my-8 w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#121729] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 rounded-full bg-slate-900/70 p-2 text-white transition-colors hover:bg-slate-900"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-video w-full overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-800">
              <SkeletonImage src={assetUrl(activeProject.image_url)} alt={activeProject.title} className="h-full w-full" imgClassName="h-full w-full object-cover" />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                {activeProject.category}
              </p>
              {activeProject.is_client_work && <ClientBadge />}
            </div>
            {activeProject.is_client_work && activeProject.client_name && (
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Client: <span className="font-medium text-slate-700 dark:text-slate-200">{activeProject.client_name}</span>
              </p>
            )}
            <h3 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{activeProject.title}</h3>
            <p className="mt-4 whitespace-pre-line text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {activeProject.description}
            </p>

            {activeProject.tags?.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {activeProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-200 pt-6 dark:border-white/10">
              {activeProject.github_url && (
                <a
                  href={activeProject.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-300 px-5 text-sm font-semibold text-slate-700 hover:border-violet-400 dark:border-white/10 dark:text-slate-200"
                >
                  <Code className="h-4 w-4" />
                  View Repository
                </a>
              )}
              {hasLiveUrl(activeProject) && (
                <a
                  href={activeProject.project_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-violet-600 px-5 text-sm font-semibold text-white hover:bg-violet-500"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectsSection;
