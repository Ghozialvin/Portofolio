// Content files (images, CV) live in the Supabase Storage bucket below.
// The database stores only the path inside the bucket, e.g. "projects/beach-waste-detection.png",
// so the same seed data works for any Supabase project.

export const STORAGE_BUCKET = "portfolio-assets";

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL || "").replace(/\/+$/, "");

/**
 * Turns a stored value into a URL the browser can load.
 * - Full URLs (http, https, blob, data) are returned unchanged.
 * - Bucket paths become the public Storage URL.
 */
export const assetUrl = (value) => {
  if (!value || typeof value !== "string") return "";
  if (/^(https?:|blob:|data:)/i.test(value)) return value;
  if (!supabaseUrl) return "";
  const path = value.replace(/^\/+/, "");
  return `${supabaseUrl}/storage/v1/object/public/${STORAGE_BUCKET}/${path}`;
};

/** Extracts the bucket path from a stored value (a bucket path or a public Storage URL). */
export const storagePathOf = (value) => {
  if (!value || typeof value !== "string") return null;
  if (/^(blob:|data:)/i.test(value)) return null;
  if (/^https?:/i.test(value)) {
    const marker = `/${STORAGE_BUCKET}/`;
    const index = value.indexOf(marker);
    return index === -1 ? null : value.slice(index + marker.length).split("?")[0];
  }
  return value.replace(/^\/+/, "");
};
