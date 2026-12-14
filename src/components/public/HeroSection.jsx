import React from "react";
import { Link as ScrollLink } from "react-scroll";
import { Send, ArrowDown, Briefcase, FolderOpen, Award, Layers } from "lucide-react";
import { Container } from "./SectionHeading";
import { NAV_OFFSET, YEARS_OF_EXPERIENCE, focusIcon } from "./helpers";
import { assetUrl } from "@/lib/assetUrl";
import { SkeletonImage } from "@/components/common/Skeleton";

const HeroSection = ({ profile, focusAreas = [], counts = {} }) => {
  const {
    full_name = "Ghozi Alvin Karim",
    headline = "Data Enthusiast & Machine Learning Practitioner",
    bio_intro = "I am interested in Data Science, Data Analyst, Business Intelligence Analytics, and Risk Data Analyst. I have a strong passion for learning and creating data-driven solutions.",
    hero_image_url = "",
  } = profile || {};

  const stats = [
    { icon: Briefcase, value: `${YEARS_OF_EXPERIENCE} Years`, label: "Hands-on Experience" },
    { icon: FolderOpen, value: `${counts.projects ?? 0} Projects`, label: "Selected Work" },
    { icon: Award, value: `${counts.certificates ?? 0} Certifications`, label: "Courses & Credentials" },
    { icon: Layers, value: `${counts.skills ?? 0} Tools`, label: "Technologies Used" },
  ];

  const [chipA, chipB] = focusAreas;

  return (
    <section id="hero" className="pt-32 sm:pt-40 pb-10">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Copy */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-slate-900 dark:text-white">
              Hello, I'm
              <br />
              <span className="text-gradient">{full_name}</span>
            </h1>

            <p className="mt-6 text-xl sm:text-2xl leading-snug text-slate-600 dark:text-slate-300">
              {headline}
            </p>

            <p className="mt-5 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed text-slate-500 dark:text-slate-400">
              {bio_intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <ScrollLink
                to="contact"
                smooth
                duration={600}
                offset={NAV_OFFSET}
                className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-xl bg-violet-600 px-6 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition-colors hover:bg-violet-500"
              >
                <Send className="h-4 w-4" />
                Let's Connect
              </ScrollLink>
              <ScrollLink
                to="projects"
                smooth
                duration={600}
                offset={NAV_OFFSET}
                className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-xl border border-slate-300 px-6 text-sm font-semibold text-slate-700 transition-colors hover:border-violet-400 hover:text-violet-600 dark:border-white/15 dark:text-white dark:hover:border-violet-500/60 dark:hover:text-white"
              >
                <ArrowDown className="h-4 w-4" />
                View Projects
              </ScrollLink>
            </div>
          </div>

          {/* Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="rounded-[28px] border-2 border-violet-500/70 p-3 shadow-[0_0_60px_-12px_rgba(139,92,246,0.65),0_0_110px_-30px_rgba(34,211,238,0.45)]">
                <div className="w-64 sm:w-80 aspect-[4/5] overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-800">
                  {hero_image_url ? (
                    <SkeletonImage src={assetUrl(hero_image_url)} alt={full_name} className="h-full w-full" imgClassName="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm text-slate-500">
                      Photo
                    </div>
                  )}
                </div>
              </div>

              {chipA && (
                <div className="glass-chip absolute -left-8 sm:-left-20 top-[18%] flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-800 shadow-lg dark:text-slate-100">
                  <span className="text-violet-500 dark:text-violet-400">{focusIcon(chipA.domain, "h-4 w-4")}</span>
                  {chipA.domain}
                </div>
              )}
              {chipB && (
                <div className="glass-chip absolute -right-6 sm:-right-14 top-[62%] flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-800 shadow-lg dark:text-slate-100">
                  <span className="text-violet-500 dark:text-violet-400">{focusIcon(chipB.domain, "h-4 w-4")}</span>
                  {chipB.domain}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(({ icon, value, label }) => {
            const Icon = icon;
            return (
            <div key={label} className="surface flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4 rounded-2xl p-4 sm:p-5">
              <span className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-violet-400">
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-base sm:text-xl font-semibold break-words text-slate-900 dark:text-white">{value}</p>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">{label}</p>
              </div>
            </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default HeroSection;
