// Page sections, in order. The navbar links and the section ids both come from here.

export type NavLink = {
  id: string; // matches the section's id attribute
  label: string;
};

export const navLinks: NavLink[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
