import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { usePortfolioData } from "@/hooks/usePortfolioData";
import Navbar from "@/components/public/Navbar";
import HeroSection from "@/components/public/HeroSection";
import AboutSection from "@/components/public/AboutSection";
import ProjectsSection from "@/components/public/ProjectsSection";
import SkillsSection from "@/components/public/SkillsSection";
import TimelineSection from "@/components/public/TimelineSection";
import CertsSection from "@/components/public/CertsSection";
import ContactSection from "@/components/public/ContactSection";
import Footer from "@/components/public/Footer";
import HomeSkeleton from "@/components/public/HomeSkeleton";
import { timelineGroup } from "@/lib/timeline";
import { EDUCATION_SECTION, EXPERIENCE_SECTION } from "@/components/public/timelineSections";
import { NAV_OFFSET } from "@/components/public/helpers";
import { useSeo } from "@/hooks/useSeo";
import { PAGES } from "@/lib/seo";

const Home = () => {
  const {
    profile,
    focusAreas,
    projects,
    certificates,
    timeline,
    skills,
    loading,
  } = usePortfolioData();
  const { hash } = useLocation();
  useSeo(PAGES.home);

  // Arriving from another page: start at the top, or at the section named in the URL (e.g. /#skills).
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only when the page is first opened
  }, []);

  useEffect(() => {
    if (!hash || loading) return;
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (el) {
      requestAnimationFrame(() =>
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + NAV_OFFSET, behavior: "smooth" })
      );
    }
  }, [hash, loading]);

  if (loading && !profile) {
    return (
      <div className="relative min-h-screen text-slate-900 dark:text-slate-100">
        <Navbar profile={null} />
        <HomeSkeleton />
      </div>
    );
  }

  const experience = timeline.filter((t) => timelineGroup(t.category) === "experience");
  const education = timeline.filter((t) => timelineGroup(t.category) === "education");

  return (
    <div className="relative min-h-screen text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Navbar profile={profile} />

      <main>
        <HeroSection
          profile={profile}
          focusAreas={focusAreas}
          counts={{
            projects: projects.length,
            certificates: certificates.length,
            skills: skills.length,
          }}
        />
        <AboutSection profile={profile} focusAreas={focusAreas} />
        <ProjectsSection projects={projects} />
        <SkillsSection skills={skills} />
        <TimelineSection {...EXPERIENCE_SECTION} items={experience} />
        <TimelineSection {...EDUCATION_SECTION} items={education} />
        <CertsSection certificates={certificates} />
        <ContactSection profile={profile} />
      </main>

      <Footer profile={profile} />
    </div>
  );
};

export default Home;
