// Timeline categories (education_timeline.category) and which section shows them.

export const TIMELINE_CATEGORIES = [
  { value: "work", label: "Work", adminLabel: "Pekerjaan (Full-time / Part-time)", group: "experience" },
  { value: "internship", label: "Internship", adminLabel: "Magang / Internship", group: "experience" },
  { value: "freelance", label: "Freelance", adminLabel: "Freelance / Kontrak", group: "experience" },
  { value: "education", label: "Education", adminLabel: "Edukasi / Gelar Akademik", group: "education" },
  { value: "assistant", label: "Teaching Assistant", adminLabel: "Asisten Praktikum & Lab", group: "education" },
  { value: "project", label: "Research", adminLabel: "Riset & Proyek Akademik", group: "education" },
  { value: "organization", label: "Leadership", adminLabel: "Organisasi & Kepanitiaan", group: "education" },
];

const byValue = Object.fromEntries(TIMELINE_CATEGORIES.map((c) => [c.value, c]));

export const timelineLabel = (category) => byValue[category]?.label || category || "";
export const timelineGroup = (category) => byValue[category]?.group || "experience";

const ONGOING = /present|now|current|sekarang|saat ini/i;

// English and Indonesian month abbreviations -> 0-11
const MONTHS = {
  jan: 0, feb: 1, mar: 2, apr: 3, may: 4, mei: 4, jun: 5, jul: 6,
  aug: 7, agu: 7, agt: 7, sep: 8, oct: 9, okt: 9, nov: 10, dec: 11, des: 11,
};
const DATE_TOKEN = /(?:\b([a-z]{3})[a-z]*\.?\s+)?\b((?:19|20)\d{2})\b/gi;

/**
 * Reads a free-text period ("2021 - 2025", "Jun 2024 - Jul 2024", "Sept 2026 - Present")
 * into sortable month indexes (year * 12 + month). A start without a month counts as January,
 * an end without a month as December.
 */
export const periodRange = (period = "") => {
  const text = String(period);
  const tokens = [...text.matchAll(DATE_TOKEN)].map(([, month, year]) => ({
    year: Number(year),
    month: month ? MONTHS[month.toLowerCase()] : undefined,
  }));
  const ongoing = ONGOING.test(text);
  if (tokens.length === 0) return { start: null, end: ongoing ? Infinity : null, ongoing };

  const first = tokens[0];
  const last = tokens[tokens.length - 1];
  return {
    start: first.year * 12 + (first.month ?? 0),
    end: ongoing ? Infinity : last.year * 12 + (last.month ?? 11),
    ongoing,
  };
};

const compareDesc = (a, b) => {
  if (a === b) return 0;
  if (a === null) return 1;
  if (b === null) return -1;
  return b > a ? 1 : -1;
};

/** Most recent first: by end date, then start date, then the admin sort order. */
export const sortByRecency = (items = []) =>
  [...items].sort((a, b) => {
    const pa = periodRange(a.period);
    const pb = periodRange(b.period);
    return (
      compareDesc(pa.end, pb.end) ||
      compareDesc(pa.start, pb.start) ||
      (a.sort_order ?? 0) - (b.sort_order ?? 0)
    );
  });

/** Description lines as bullet points ("- ", "• " or "* " prefixes are dropped). */
export const descriptionPoints = (description = "") =>
  String(description)
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*[-•*]\s*/, "").trim())
    .filter(Boolean);
