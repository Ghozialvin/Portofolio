/**
 * Single source of truth for the site's in-page navigation.
 *
 * `sectionId` MUST match the `id` attribute rendered on the target section:
 *   - Introduction  -> src/components/introduction/Introduction.jsx
 *   - Profile       -> src/components/profile/Profile.jsx
 *   - WorkProcess   -> src/components/work-process/WorkProcess.jsx
 *   - Portfolio     -> src/components/portfolio/Portfolio.jsx
 *   - Blog          -> src/components/blog/Blog.jsx
 *
 * Previously NavBar and Footer each kept their own copy of this list and had
 * drifted out of sync (Footer pointed at "#Home", "#About", etc., which don't
 * exist in the DOM). Both now import from here so the two stay consistent.
 */
export const navItems = [
  { id: 1, name: "Introduction", sectionId: "introduction" },
  { id: 2, name: "About Me", sectionId: "profile" },
  { id: 3, name: "Education", sectionId: "work-process" },
  { id: 4, name: "Project", sectionId: "portfolio" },
  { id: 5, name: "Certification", sectionId: "blog" },
  // { id: 6, name: "Services", sectionId: "services" },
];
