import React from "react";
import SectionHeading, { Container } from "./SectionHeading";
import { descriptionPoints, periodRange, sortByRecency, timelineLabel } from "@/lib/timeline";

/* Step marker on the rail. The most recent entry is filled and pulses: the reader starts there. */
const StepMarker = ({ number, latest }) => (
  <span aria-hidden="true" className="absolute -left-16 sm:-left-20 top-5 flex h-11 w-11 items-center justify-center">
    {latest && <span className="absolute inset-0 rounded-full bg-violet-500/40 motion-safe:animate-ping" />}
    <span
      className={`relative flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold tabular-nums ring-4 ring-[#f5f6fa] dark:ring-[#0a0d18] ${
        latest
          ? "bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-[0_0_24px_rgba(139,92,246,0.65)]"
          : "border-2 border-violet-500/70 bg-white text-violet-600 shadow-[0_0_14px_rgba(139,92,246,0.25)] dark:bg-[#121729] dark:text-violet-300"
      }`}
    >
      {String(number).padStart(2, "0")}
    </span>
  </span>
);

const RailCap = ({ children, position }) => (
  <span
    className={`absolute left-[22px] -translate-x-1/2 ${
      position === "top" ? "top-0" : "bottom-0"
    } rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-violet-700 backdrop-blur dark:text-violet-300`}
  >
    {children}
  </span>
);

const TimelineSection = ({ id, index, label, title, accent, subtitle, items = [], emptyText }) => {
  const entries = sortByRecency(items);

  return (
    <section id={id} className="py-16 sm:py-24">
      <Container>
        <SectionHeading index={index} label={label} title={title} accent={accent} subtitle={subtitle} />

        {entries.length === 0 ? (
          <p className="surface mx-auto max-w-xl rounded-2xl p-6 text-center text-sm text-slate-500 dark:text-slate-400">
            {emptyText}
          </p>
        ) : (
          <div className="relative mx-auto max-w-4xl pt-10 pb-10">
            {/* Rail: reads from "Now" at the top down to "Earlier" */}
            <span
              aria-hidden="true"
              className="absolute left-[21px] top-6 bottom-6 w-0.5 rounded-full bg-gradient-to-b from-violet-500 via-indigo-500/50 to-violet-500/10"
            />
            <RailCap position="top">Now</RailCap>
            {entries.length > 1 && <RailCap position="bottom">Earlier</RailCap>}

            <ol className="space-y-6 pl-16 sm:pl-20">
              {entries.map((item, idx) => {
                const latest = idx === 0;
                const { ongoing } = periodRange(item.period);
                const points = descriptionPoints(item.description);
                return (
                  <li key={item.id || idx} className="relative">
                    <StepMarker number={idx + 1} latest={latest} />
                    {/* Connector from the marker to the card */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-5 sm:-left-9 top-[41px] h-px w-5 sm:w-9 bg-gradient-to-r from-violet-500/60 to-violet-500/10"
                    />

                    <article
                      className={`surface rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-500/40 ${
                        latest ? "border-violet-500/40 shadow-[0_10px_40px_-18px_rgba(139,92,246,0.55)]" : ""
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        {item.period && (
                          <span className="rounded-md bg-violet-500/10 px-2 py-0.5 text-xs font-semibold tabular-nums text-violet-700 dark:text-violet-300">
                            {item.period}
                          </span>
                        )}
                        {(latest || ongoing) && (
                          <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            {ongoing ? "Current" : "Latest"}
                          </span>
                        )}
                        <span className="ml-auto rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-0.5 text-xs font-medium text-violet-700 dark:text-violet-300">
                          {timelineLabel(item.category)}
                        </span>
                      </div>

                      <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                      {(item.institution || item.location) && (
                        <p className="mt-0.5 text-sm font-medium text-slate-500 dark:text-slate-400">
                          {item.institution}
                          {item.institution && item.location && <span className="mx-1.5 text-violet-500/70">•</span>}
                          {item.location && <span className="font-normal">{item.location}</span>}
                        </p>
                      )}
                      {points.length > 1 ? (
                        <ul className="mt-4 space-y-2">
                          {points.map((point, i) => (
                            <li key={i} className="flex gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                              <span
                                aria-hidden="true"
                                className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500 ring-4 ring-violet-500/15"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{points[0] || ""}</p>
                      )}
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </Container>
    </section>
  );
};

export default TimelineSection;
