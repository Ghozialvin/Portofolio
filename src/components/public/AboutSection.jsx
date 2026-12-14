import React from "react";
import { MapPin, BriefcaseBusiness } from "lucide-react";
import { Container, SectionPill } from "./SectionHeading";
import { LOCATION, focusIcon } from "./helpers";
import { assetUrl } from "@/lib/assetUrl";
import { SkeletonImage } from "@/components/common/Skeleton";

const AboutSection = ({ profile, focusAreas = [] }) => {
  const {
    bio_about = "A Data Science graduate from the Sumatra Institute of Technology with experience in data science, data analytics, business intelligence, and machine learning. Passionate about solving problems and creating data-driven solutions.",
    about_image_url = "",
    full_name = "Ghozi Alvin Karim",
    is_available_for_hire = true,
  } = profile || {};

  return (
    <section id="about" className="py-12 sm:py-16">
      <Container>
        <div className="surface rounded-3xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
            {/* Photo + info card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm pb-10">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-800">
                    {about_image_url ? (
                      <SkeletonImage src={assetUrl(about_image_url)} alt={full_name} loading="lazy" className="h-full w-full" imgClassName="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-sm text-slate-500">Photo</div>
                    )}
                  </div>
                </div>

                <div className="glass-chip absolute bottom-0 -inset-x-2 sm:-inset-x-6 space-y-2 rounded-2xl px-5 py-4 shadow-xl">
                  <p className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-200">
                    <MapPin className="h-4 w-4 shrink-0 text-violet-500 dark:text-violet-400" />
                    Based in {LOCATION}
                  </p>
                  {is_available_for_hire && (
                    <p className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-200">
                      <BriefcaseBusiness className="h-4 w-4 shrink-0 text-emerald-500 dark:text-emerald-400" />
                      Available for Data Science / Analyst Projects
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Copy */}
            <div className="lg:col-span-7">
              <SectionPill>01 / About Me</SectionPill>
              <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                Engineering <span className="text-violet-600 dark:text-violet-400">Data-Driven</span> Solutions
              </h2>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                {bio_about}
              </p>

              {focusAreas.length > 0 && (
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {focusAreas.map((area, i) => (
                    <div
                      key={area.id}
                      className={`flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/[0.07] dark:bg-white/[0.03] ${
                        focusAreas.length % 2 === 1 && i === focusAreas.length - 1 ? "sm:col-span-2" : ""
                      }`}
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-violet-400">
                        {focusIcon(area.domain)}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-semibold text-slate-900 dark:text-white">{area.domain}</h3>
                        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{area.skills_summary}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutSection;
