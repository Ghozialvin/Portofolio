import React, { useEffect } from "react";
import { ChevronRight } from "lucide-react";
import { usePortfolioData } from "@/hooks/usePortfolioData";
import { useSeo } from "@/hooks/useSeo";
import { PAGES, SECTION_PAGE_KEYS } from "@/lib/seo";
import { timelineGroup } from "@/lib/timeline";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import SiteLink from "@/components/public/SiteLink";
import { Container } from "@/components/public/SectionHeading";
import AboutSection from "@/components/public/AboutSection";
import ProjectsSection from "@/components/public/ProjectsSection";
import TimelineSection from "@/components/public/TimelineSection";
import CertsSection from "@/components/public/CertsSection";
import { EDUCATION_SECTION, EXPERIENCE_SECTION } from "@/components/public/timelineSections";
import { Skeleton } from "@/components/common/Skeleton";

const SectionSkeleton = () => (
  <Container className="py-16 sm:py-24">
    <div className="flex flex-col items-center gap-4">
      <Skeleton className="h-7 w-36 rounded-full" />
      <Skeleton className="h-10 w-80 max-w-full" />
      <Skeleton className="h-5 w-[28rem] max-w-full" />
    </div>
    <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {[0, 1, 2].map((i) => (
        <Skeleton key={i} className="h-72 w-full rounded-2xl" />
      ))}
    </div>
  </Container>
);

/** A single portfolio section on its own URL (e.g. /projects/), so it can be indexed and shown as a sitelink. */
const SectionPage = ({ section }) => {
  const page = PAGES[section];
  const { profile, focusAreas, projects, certificates, timeline, loading } = usePortfolioData();
  useSeo(page);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [section]);

  const renderSection = () => {
    switch (section) {
      case "about":
        return <AboutSection profile={profile} focusAreas={focusAreas} />;
      case "projects":
        return <ProjectsSection projects={projects} />;
      case "experience":
        return (
          <TimelineSection
            {...EXPERIENCE_SECTION}
            items={timeline.filter((t) => timelineGroup(t.category) === "experience")}
          />
        );
      case "education":
        return (
          <TimelineSection
            {...EDUCATION_SECTION}
            items={timeline.filter((t) => timelineGroup(t.category) === "education")}
          />
        );
      case "certifications":
        return <CertsSection certificates={certificates} />;
      default:
        return null;
    }
  };

  const otherPages = SECTION_PAGE_KEYS.filter((key) => key !== section);

  return (
    <div className="relative min-h-screen text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Navbar profile={profile} />

      <main className="pt-24 sm:pt-28">
        <h1 className="sr-only">{page.title}</h1>

        <Container>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
            <SiteLink target="hero" className="transition-colors hover:text-violet-600 dark:hover:text-white">
              Home
            </SiteLink>
            <ChevronRight className="h-4 w-4 opacity-60" aria-hidden="true" />
            <span className="font-medium text-slate-800 dark:text-slate-200" aria-current="page">
              {page.label}
            </span>
          </nav>
        </Container>

        <div className="-mt-6">{loading && !profile ? <SectionSkeleton /> : renderSection()}</div>

        <Container className="pb-16">
          <div className="surface rounded-2xl p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
              Continue exploring
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <SiteLink
                target="hero"
                className="rounded-full bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
              >
                Full portfolio
              </SiteLink>
              {otherPages.map((key) => (
                <SiteLink
                  key={key}
                  target={key}
                  className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700 transition-colors hover:border-violet-400 hover:text-violet-600 dark:border-white/10 dark:text-slate-300 dark:hover:border-violet-500/50 dark:hover:text-white"
                >
                  {PAGES[key].label}
                </SiteLink>
              ))}
              <SiteLink
                target="contact"
                className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700 transition-colors hover:border-violet-400 hover:text-violet-600 dark:border-white/10 dark:text-slate-300 dark:hover:border-violet-500/50 dark:hover:text-white"
              >
                Contact
              </SiteLink>
            </div>
          </div>
        </Container>
      </main>

      <Footer profile={profile} />
    </div>
  );
};

export default SectionPage;
