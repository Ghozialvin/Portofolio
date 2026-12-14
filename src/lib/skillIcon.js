// Skill logos.
// icon_slug holds an Iconify icon id ("prefix:name", e.g. "logos:python") for full-colour official
// logos — search at https://icones.js.org. A plain slug without ":" (e.g. "python") is still
// supported and served as a single-colour Simple Icons logo.

export const skillIconUrl = (iconSlug, brandColor) => {
  const slug = (iconSlug || "").trim();
  if (!slug) return "";
  if (slug.includes(":")) {
    const [prefix, ...rest] = slug.split(":");
    return `https://api.iconify.design/${encodeURIComponent(prefix)}/${encodeURIComponent(rest.join(":"))}.svg`;
  }
  const color = (brandColor || "8B5CF6").replace("#", "");
  return `https://cdn.simpleicons.org/${encodeURIComponent(slug)}/${color}`;
};

export const skillInitials = (name = "") => {
  const words = name.split(/[\s/.-]+/).filter(Boolean);
  if (words.length > 1) return (words[0][0] + words[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
};
