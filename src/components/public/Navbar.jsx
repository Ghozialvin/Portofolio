import React, { useState } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import logo from "@assets/logo/logo.webp";
import { getCvUrl } from "./helpers";
import SiteLink from "./SiteLink";

const navLinks = [
  { name: "Home", target: "hero" },
  { name: "About", target: "about" },
  { name: "Projects", target: "projects" },
  { name: "Skills", target: "skills" },
  { name: "Experience", target: "experience" },
  { name: "Education", target: "education" },
  { name: "Certifications", target: "certifications" },
  { name: "Contact", target: "contact" },
];

const Navbar = ({ profile }) => {
  const { isDark, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const fullName = profile?.full_name || "Ghozi Alvin Karim";
  const cvUrl = getCvUrl(profile);

  const iconButton =
    "inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors border-slate-200 text-slate-600 hover:text-violet-600 hover:border-violet-300 dark:border-white/10 dark:text-slate-300 dark:hover:text-white dark:hover:border-violet-500/50";

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className="nav-surface mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 rounded-2xl px-4 sm:px-5 shadow-lg shadow-black/5 dark:shadow-black/30">
        {/* Brand */}
        <SiteLink
          target="hero"
          className="flex items-center gap-3"
          onClick={() => setMobileMenuOpen(false)}
        >
          <span className="h-9 w-9 overflow-hidden rounded-xl ring-1 ring-violet-500/50 bg-violet-600/20">
            <img src={logo} alt="" className="h-full w-full object-cover" />
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-slate-900 dark:text-white">
            {fullName}
          </span>
        </SiteLink>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-7">
          {navLinks.map((item) => (
            <li key={item.target}>
              <SiteLink
                target={item.target}
                spy
                activeClass="!text-violet-600 dark:!text-violet-400 after:!scale-x-100"
                className="relative py-2 text-sm text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-violet-500 after:transition-transform"
              >
                {item.name}
              </SiteLink>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href={cvUrl}
            target="_blank"
            rel="noreferrer"
            download
            className="hidden sm:inline-flex h-10 items-center rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition-colors hover:bg-violet-500"
          >
            Download CV
          </a>
          <button
            type="button"
            onClick={toggleTheme}
            className={iconButton}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className={`${iconButton} lg:hidden`}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="nav-surface mx-auto mt-2 max-w-6xl rounded-2xl p-3 shadow-xl lg:hidden">
          {navLinks.map((item) => (
            <SiteLink
              key={item.target}
              target={item.target}
              onClick={() => setMobileMenuOpen(false)}
              activeClass="bg-violet-500/10 !text-violet-600 dark:!text-white"
              className="block rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-violet-500/10 hover:text-violet-600 dark:text-slate-300 dark:hover:text-white"
            >
              {item.name}
            </SiteLink>
          ))}
          <a
            href={cvUrl}
            target="_blank"
            rel="noreferrer"
            download
            className="mt-2 flex h-11 items-center justify-center rounded-xl bg-violet-600 text-sm font-semibold text-white sm:hidden"
          >
            Download CV
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
