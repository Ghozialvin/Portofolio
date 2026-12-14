import React from "react";
import { Brain, BarChart3, Database } from "lucide-react";
import { assetUrl } from "@/lib/assetUrl";

/* Scroll offset for react-scroll links: fixed navbar (top-4 + h-16) plus breathing room. */
export const NAV_OFFSET = -96;

/* Shown in the stats row. Update when it changes. */
export const YEARS_OF_EXPERIENCE = "2+";

export const LOCATION = "Lampung / South Sumatra, Indonesia";

/* Default CV location inside the Storage bucket. */
export const DEFAULT_CV_PATH = "documents/CV_Ghozi_Alvin.pdf";

/* CV from the CMS (bucket path or external link); bucket files are served as a download. */
export const getCvUrl = (profile) => {
  const value = profile?.cv_url && profile.cv_url !== "#!" ? profile.cv_url : DEFAULT_CV_PATH;
  if (/^https?:/i.test(value)) return value;
  const url = assetUrl(value);
  return url ? `${url}?download=CV_Ghozi_Alvin.pdf` : "";
};

export const focusIcon = (domain, className = "w-5 h-5") => {
  const d = (domain || "").toLowerCase();
  if (d.includes("science") || d.includes("learning")) return <Brain className={className} />;
  if (d.includes("analyst") || d.includes("bi") || d.includes("intelligence"))
    return <BarChart3 className={className} />;
  return <Database className={className} />;
};

export const socialLinks = (profile) =>
  [
    ["GitHub", profile?.github_url],
    ["LinkedIn", profile?.linkedin_url],
    ["Instagram", profile?.instagram_url],
  ].filter(([, url]) => url);
