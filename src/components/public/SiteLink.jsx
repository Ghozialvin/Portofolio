import React from "react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { Link as ScrollLink } from "react-scroll";
import { PAGES, sectionHref } from "@/lib/seo";
import { NAV_OFFSET } from "./helpers";

const withBase = (path) => `${import.meta.env.BASE_URL.replace(/\/+$/, "")}${path}`;

/**
 * Navigation link for a section.
 * On the home page it smooth-scrolls, but still carries a real href so search engines can follow it.
 * On other pages it navigates to the section's own page, or to the home-page anchor.
 */
const SiteLink = ({ target, className = "", activeClass = "", spy = false, onClick, children }) => {
  const { pathname } = useLocation();
  const to = sectionHref(target);

  if (pathname === "/") {
    return (
      <ScrollLink
        to={target}
        href={withBase(to)}
        spy={spy}
        smooth
        duration={600}
        offset={target === "hero" ? 0 : NAV_OFFSET}
        activeClass={activeClass || undefined}
        className={`cursor-pointer ${className}`}
        onClick={onClick}
      >
        {children}
      </ScrollLink>
    );
  }

  const normalized = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const active = Boolean(PAGES[target]) && normalized === to;

  return (
    <RouterLink
      to={to}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`${className} ${active ? activeClass : ""}`}
    >
      {children}
    </RouterLink>
  );
};

export default SiteLink;
