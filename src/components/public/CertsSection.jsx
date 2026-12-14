import React, { useEffect, useState } from "react";
import { ExternalLink, X } from "lucide-react";
import SectionHeading, { Container } from "./SectionHeading";
import { assetUrl } from "@/lib/assetUrl";
import { SkeletonImage } from "@/components/common/Skeleton";

const yearOf = (date = "") => (String(date).match(/\d{4}/) || [""])[0];
const hasCredential = (cert) => cert?.credential_url && cert.credential_url !== "#!";

const CertsSection = ({ certificates = [] }) => {
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!selectedCert) return undefined;
    const onKey = (e) => e.key === "Escape" && setSelectedCert(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedCert]);

  return (
    <section id="certifications" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          index="06"
          label="Certifications"
          title="Certifications &"
          accent="Honors"
          subtitle="Professional courses, certifications, and university lab assistantships."
        />

        <div className="flex flex-wrap justify-center gap-5">
          {certificates.map((cert) => {
            const year = yearOf(cert.issue_date);
            return (
              <button
                key={cert.id}
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="surface group flex w-full flex-col overflow-hidden rounded-2xl text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-500/40 hover:shadow-[0_14px_40px_-20px_rgba(139,92,246,0.6)] sm:w-[calc(50%-10px)] lg:w-[calc(25%-15px)]"
              >
                {/* Same frame for every certificate, whatever its size */}
                <div className="relative aspect-[4/3] w-full bg-gradient-to-br from-slate-100 to-slate-200/70 p-5 dark:from-slate-800/60 dark:to-slate-900/40">
                  <SkeletonImage
                    src={assetUrl(cert.image_url)}
                    alt=""
                    loading="lazy"
                    className="flex h-full w-full items-center justify-center rounded-md"
                    imgClassName="max-h-full max-w-full rounded-md object-contain shadow-lg shadow-slate-900/20 group-hover:scale-[1.04]"
                  />
                  <span className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="rounded-full bg-slate-900/80 px-3 py-1 text-[11px] font-medium text-white backdrop-blur">
                      View certificate
                    </span>
                  </span>
                </div>

                <div className="flex flex-1 flex-col border-t border-slate-200/70 p-4 dark:border-white/5">
                  <div className="flex items-center justify-between gap-2">
                    {cert.category && (
                      <span className="truncate rounded-md bg-violet-500/10 px-2 py-0.5 text-[11px] font-semibold text-violet-700 dark:text-violet-300">
                        {cert.category}
                      </span>
                    )}
                    {year && (
                      <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-md bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        {year}
                      </span>
                    )}
                  </div>
                  <h3
                    title={cert.title}
                    className="mt-3 line-clamp-2 min-h-[2lh] text-sm sm:text-[15px] font-semibold leading-snug text-slate-900 dark:text-white"
                  >
                    {cert.title}
                  </h3>
                  <p className="mt-auto truncate pt-2 text-xs text-slate-500 dark:text-slate-400">{cert.issuer}</p>
                </div>
              </button>
            );
          })}
        </div>
      </Container>

      {/* Lightbox */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
            className="relative w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-white/10 dark:bg-[#121729] sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 rounded-full bg-slate-900/70 p-2 text-white transition-colors hover:bg-slate-900"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex max-h-[70vh] items-center justify-center overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-950">
              <SkeletonImage src={assetUrl(selectedCert.image_url)} alt={selectedCert.title} className="flex min-h-[40vh] w-full items-center justify-center" imgClassName="max-h-[70vh] w-full object-contain" />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-violet-600 dark:text-violet-400">{selectedCert.issuer}</p>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{selectedCert.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{selectedCert.issue_date}</p>
              </div>
              {hasCredential(selectedCert) && (
                <a
                  href={selectedCert.credential_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white hover:bg-violet-500"
                >
                  <ExternalLink className="h-4 w-4" />
                  Verify Credential
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CertsSection;
