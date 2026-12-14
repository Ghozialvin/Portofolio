import React from "react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa6";
import { socialLinks } from "./helpers";

const ICONS = { GitHub: FaGithub, LinkedIn: FaLinkedin, Instagram: FaInstagram };

const SocialIcons = ({ profile, className = "" }) => (
  <div className={`flex items-center gap-2 ${className}`}>
    {socialLinks(profile).map(([label, url]) => {
      const Icon = ICONS[label];
      return (
        <a
          key={label}
          href={url}
          target="_blank"
          rel="noreferrer"
          title={label}
          aria-label={label}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-violet-400 hover:text-violet-600 dark:border-white/10 dark:text-slate-400 dark:hover:border-violet-500/50 dark:hover:text-white"
        >
          <Icon className="h-[18px] w-[18px]" />
        </a>
      );
    })}
  </div>
);

export default SocialIcons;
