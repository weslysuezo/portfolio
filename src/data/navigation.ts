// Page sections, in order. The navbar links, section ids, and section headings all come from here.

export type NavLink = {
  id: string; // matches the section's id attribute
  label: string; // short text in the navbar
  title?: string; // section heading, if different from the label
};

export const navLinks: NavLink[] = [
  { id: "about", label: "About", title: "About Me" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "education", label: "Education", title: "Education, Awards and Training" },
  { id: "contact", label: "Contact", title: "Get in Touch" },
];

export function sectionTitle(id: string): string {
  const link = navLinks.find((l) => l.id === id);
  return link?.title ?? link?.label ?? id;
}
