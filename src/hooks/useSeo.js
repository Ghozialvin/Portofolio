import { useEffect } from "react";
import { pageUrl } from "@/lib/seo";

const upsertMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

/**
 * Keeps <head> in step with the current page after client-side navigation.
 * The first load already has the right tags: scripts/generate-seo.mjs writes them into each page's HTML.
 */
export const useSeo = ({ title, description, path, noindex = false }) => {
  useEffect(() => {
    if (title) {
      document.title = title;
      upsertMeta("property", "og:title", title);
      upsertMeta("name", "twitter:title", title);
    }
    if (description) {
      upsertMeta("name", "description", description);
      upsertMeta("property", "og:description", description);
      upsertMeta("name", "twitter:description", description);
    }
    if (path) {
      const url = pageUrl(path);
      upsertMeta("property", "og:url", url);
      const canonical = document.head.querySelector('link[rel="canonical"]');
      if (canonical) canonical.setAttribute("href", url);
    }

    const robots = document.head.querySelector('meta[name="robots"]');
    if (noindex) upsertMeta("name", "robots", "noindex, nofollow");
    else if (robots) robots.remove();
  }, [title, description, path, noindex]);
};
