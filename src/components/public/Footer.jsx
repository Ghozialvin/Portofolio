import React from "react";
import logo from "@assets/logo/logo.webp";
import { Container } from "./SectionHeading";
import SocialIcons from "./SocialIcons";
import SiteLink from "./SiteLink";

const footerLinks = [
  { name: "Home", target: "hero" },
  { name: "About", target: "about" },
  { name: "Projects", target: "projects" },
  { name: "Skills", target: "skills" },
  { name: "Experience", target: "experience" },
  { name: "Education", target: "education" },
  { name: "Certifications", target: "certifications" },
  { name: "Contact", target: "contact" },
];

const Footer = ({ profile }) => {
  const fullName = profile?.full_name || "Ghozi Alvin Karim";

  return (
    <footer className="mt-8 border-t border-slate-200 bg-slate-100/80 dark:border-white/[0.06] dark:bg-[#0d1121]">
      <Container className="flex flex-col items-center gap-6 py-8 md:flex-row md:justify-between">
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center gap-3 md:justify-start">
            <span className="h-8 w-8 overflow-hidden rounded-lg ring-1 ring-violet-500/50 bg-violet-600/20">
              <img src={logo} alt="" className="h-full w-full object-cover" />
            </span>
            <span className="text-base font-semibold text-slate-900 dark:text-white">{fullName}</span>
          </div>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            &copy; {new Date().getFullYear()} {fullName}. All rights reserved.
          </p>
        </div>

        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {footerLinks.map((item) => (
            <SiteLink
              key={item.target}
              target={item.target}
              activeClass="!text-violet-600 dark:!text-violet-400"
              className="text-sm text-slate-600 transition-colors hover:text-violet-600 dark:text-slate-400 dark:hover:text-white"
            >
              {item.name}
            </SiteLink>
          ))}
        </nav>

        <SocialIcons profile={profile} />
      </Container>
    </footer>
  );
};

export default Footer;
