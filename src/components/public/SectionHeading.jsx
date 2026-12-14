import React from "react";

export const Container = ({ className = "", children }) => (
  <div className={`max-w-6xl mx-auto px-4 sm:px-6 ${className}`}>{children}</div>
);

export const SectionPill = ({ children }) => (
  <span className="inline-flex items-center rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-300">
    {children}
  </span>
);

/**
 * Section header: "02 / PORTFOLIO" pill, title with an optional violet
 * accent phrase, and a one-line subtitle.
 */
const SectionHeading = ({ index, label, title, accent, after, subtitle, align = "center" }) => {
  const centered = align === "center";
  return (
    <div className={`${centered ? "text-center mx-auto" : ""} max-w-2xl mb-10 sm:mb-12`}>
      <SectionPill>
        {index} / {label}
      </SectionPill>
      <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
        {title}
        {accent && (
          <>
            {" "}
            <span className="text-violet-600 dark:text-violet-400">{accent}</span>
          </>
        )}
        {after && <> {after}</>}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-slate-600 dark:text-slate-400">{subtitle}</p>
      )}
    </div>
  );
};

export default SectionHeading;
