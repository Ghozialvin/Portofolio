import React, { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import SectionHeading, { Container } from "./SectionHeading";
import { skillIconUrl, skillInitials } from "@/lib/skillIcon";

/* True when the visitor asked the OS to reduce motion. */
const usePrefersReducedMotion = () => {
  const query = "(prefers-reduced-motion: reduce)";
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (e) => setReduced(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return reduced;
};

/* Official logo on a white tile so its original colours stay visible in both themes;
   falls back to initials when no logo is available. */
const SkillLogo = ({ skill }) => {
  const src = skillIconUrl(skill.icon_slug, skill.brand_color);
  const [failedSrc, setFailedSrc] = useState(null);

  if (!src || failedSrc === src) {
    return (
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-xs font-bold text-violet-600 dark:text-violet-300">
        {skillInitials(skill.name)}
      </span>
    );
  }

  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-slate-200 dark:ring-white/10">
      <img
        src={src}
        alt=""
        loading="lazy"
        onError={() => setFailedSrc(src)}
        className="h-full w-full object-contain"
      />
    </span>
  );
};

const CategoryBadge = ({ category, nowrap = false }) =>
  category ? (
    <span
      className={`mt-1 inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 text-[11px] font-medium leading-tight text-violet-700 dark:text-violet-300 ${
        nowrap ? "whitespace-nowrap" : ""
      }`}
    >
      {category}
    </span>
  ) : null;

/* Card used inside the moving rows: width follows the content, nothing is cut off. */
const MarqueeCard = ({ skill }) => (
  <div className="surface mx-2 flex shrink-0 items-center gap-3 rounded-xl py-3 pl-3.5 pr-5 transition-colors hover:border-violet-500/40">
    <SkillLogo skill={skill} />
    <div>
      <p className="whitespace-nowrap text-sm font-semibold text-slate-900 dark:text-white">{skill.name}</p>
      <CategoryBadge category={skill.category} nowrap />
    </div>
  </div>
);

/* Card used in the static grid: long names and badges wrap instead of truncating. */
const GridCard = ({ skill }) => (
  <div className="surface flex h-full items-center gap-3 rounded-xl p-3.5 transition-colors hover:border-violet-500/40">
    <SkillLogo skill={skill} />
    <div className="min-w-0">
      <p className="break-words text-sm font-semibold leading-snug text-slate-900 dark:text-white">{skill.name}</p>
      <CategoryBadge category={skill.category} />
    </div>
  </div>
);

const SkillGrid = ({ items }) => (
  <div className="flex flex-wrap justify-center gap-4">
    {items.map((skill) => (
      <div
        key={skill.id}
        className="w-[calc(50%-8px)] sm:w-[calc(33.333%-11px)] lg:w-[calc(16.666%-14px)]"
      >
        <GridCard skill={skill} />
      </div>
    ))}
  </div>
);

const SkillsSection = ({ skills = [] }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const reducedMotion = usePrefersReducedMotion();

  const categories = ["All", ...Array.from(new Set(skills.map((s) => s.category).filter(Boolean)))];
  const isAll = activeCategory === "All";
  const filteredSkills = isAll ? skills : skills.filter((s) => s.category === activeCategory);

  // Two rows moving in opposite directions
  const half = Math.ceil(skills.length / 2);
  const rows = [
    { items: skills.slice(0, half), direction: "left" },
    { items: skills.slice(half), direction: "right" },
  ].filter((row) => row.items.length > 0);

  const showMarquee = isAll && !reducedMotion;

  return (
    <section id="skills" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          index="03"
          label="Skills & Tech Stack"
          title="Tools, Frameworks & Libraries"
          subtitle="A collection of tools, technologies, and frameworks I use to analyse data and build models."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-violet-600 text-white shadow-md shadow-violet-600/30"
                  : "surface text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* key re-mounts the block so it fades in on every filter change */}
        <div key={activeCategory} className="animate-fade-in">
          {showMarquee ? (
            <div className="marquee-fade -mx-4 sm:-mx-6 space-y-4">
              {rows.map((row) => (
                <Marquee
                  key={row.direction}
                  speed={40}
                  direction={row.direction}
                  pauseOnHover
                  autoFill
                  gradient={false}
                >
                  {row.items.map((skill) => (
                    <MarqueeCard key={skill.id} skill={skill} />
                  ))}
                </Marquee>
              ))}
            </div>
          ) : (
            <SkillGrid items={filteredSkills} />
          )}
        </div>
      </Container>
    </section>
  );
};

export default SkillsSection;
