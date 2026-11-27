// Single source of truth for all portfolio content.
// Both the page sections and the chatbot read from this file.
//
// Rules:
// - Only true facts. Do not invent projects, numbers, dates, or skills.
// - No phone number or home address. Email, LinkedIn, and GitHub only.
// - Every value starting with "TODO" is a placeholder you must replace.
// - To remove an optional field, delete the line (fields marked with ? are optional).

// ---------- Types ----------

export type ContactLinks = {
  email: string;
  linkedin: string;
  github: string;
};

export type SkillGroup = {
  category: string;
  skills: string[];
};

export type Experience = {
  role: string;
  company: string;
  location?: string;
  startDate: string; // e.g. "Feb 2025"
  endDate: string; // e.g. "May 2025" or "Present"
  highlights: string[]; // what you built or did, one item per bullet
  tech?: string[];
};

export type Project = {
  name: string;
  problem: string; // the problem it solves
  description: string; // what you built
  tech: string[];
  result?: string; // one real result, e.g. a measured number
  image?: string; // path inside public/, e.g. "/images/intruguard.png"
  imageAlt?: string; // describe the screenshot for screen readers
  demoUrl?: string;
  githubUrl?: string;
};

export type Certification = {
  name: string;
  issuer: string;
  date?: string;
  verifyUrl: string;
};

export type Education = {
  degree: string;
  school: string;
  location?: string;
  startYear?: string;
  endYear: string; // or "Expected 2026"
  notes?: string[];
};

export type Award = {
  title: string;
  event?: string;
  date?: string;
  description?: string;
};

export type Training = {
  title: string;
  organizer?: string;
  date?: string;
};

export type Availability = {
  startDate: string; // e.g. "January 2027"
  location: string; // e.g. "Cebu City, Philippines"
  workSetup: string; // e.g. "On-site, hybrid, or remote"
  targetRoles: string[];
};

export type Profile = {
  name: string;
  title: string;
  pitch: string;
  location: string;
  contact: ContactLinks;
  resumeUrl: string;
  photo?: string;
  photoAlt?: string;
  about: string[];
  availability: Availability;
  callToAction: string;
  skills: SkillGroup[];
  experience: Experience[];
  projects: Project[];
  certifications: Certification[];
  education: Education[];
  awards: Award[];
  training: Training[];
};

// ---------- Content ----------

export const profile: Profile = {
  // Name and title, shown in the hero and the page title
  name: "Wesly Y. Suezo",
  title: "Junior AI Engineer / Junior Software Engineer",

  // One-line pitch under the title (about 15 to 25 words)
  pitch: "TODO: one-line pitch, e.g. what you build and what you care about.",

  // City shown on the site (city only, never a home address)
  location: "TODO: city, e.g. Cebu City, Philippines",

  // Contact links (no phone number)
  contact: {
    email: "TODO: your.email@example.com",
    linkedin: "TODO: https://www.linkedin.com/in/your-handle",
    github: "TODO: https://github.com/your-handle",
  },

  // Resume file in public/ (added in Phase 5)
  resumeUrl: "/resume.pdf",

  // Optional photo in public/images/. Delete both lines to show no photo.
  photo: "/images/profile.jpg",
  photoAlt: "Portrait of Wesly Y. Suezo",

  // About section: 2 to 3 short paragraphs in your own words
  about: [
    "TODO: paragraph 1, who you are and what you studied.",
    "TODO: paragraph 2, what you like to build and what you are looking for.",
  ],

  // Availability, used by the chatbot and the contact section
  availability: {
    startDate: "TODO: e.g. January 2027",
    location: "TODO: e.g. Cebu City, Philippines",
    workSetup: "TODO: e.g. On-site, hybrid, or remote",
    targetRoles: ["Junior AI Engineer", "Junior Software Engineer"],
  },

  // Call to action in the Contact section
  callToAction:
    "TODO: e.g. I'd love to hear about junior roles on your team. Email me and I'll reply within a day.",

  // Skills, grouped. List only skills you can talk about in an interview.
  skills: [
    {
      category: "AI and Machine Learning",
      skills: ["TODO: skill", "TODO: skill"],
    },
    {
      category: "Programming Languages",
      skills: ["TODO: skill", "TODO: skill"],
    },
    {
      category: "Web and Tools",
      skills: ["TODO: skill", "TODO: skill"],
    },
    {
      category: "Cybersecurity",
      skills: ["TODO: skill", "TODO: skill"],
    },
  ],

  // Work experience, newest first
  experience: [
    {
      role: "TODO: your OJT role title",
      company: "Supporting Enterprises, Inc.",
      location: "TODO: city",
      startDate: "TODO: e.g. Feb 2025",
      endDate: "TODO: e.g. May 2025",
      highlights: [
        "TODO: what you built or did",
        "TODO: another real contribution",
      ],
      tech: ["TODO: tool or language"],
    },
  ],

  // Projects, most impressive first
  projects: [
    {
      name: "IntruGuard",
      problem: "TODO: the problem IntruGuard solves",
      description: "TODO: what you built",
      tech: ["TODO: tech"],
      result: "TODO: one real result, e.g. a measured accuracy",
      image: "/images/intruguard.png",
      imageAlt: "TODO: describe the screenshot",
      demoUrl: "TODO: live demo URL, or delete this line",
      githubUrl: "TODO: GitHub URL, or delete this line",
    },
    {
      name: "TODO: inventory system name",
      problem: "TODO: the problem it solves",
      description: "TODO: what you built",
      tech: ["TODO: tech"],
      result: "TODO: one real result, or delete this line",
      image: "/images/inventory.png",
      imageAlt: "TODO: describe the screenshot",
      demoUrl: "TODO: live demo URL, or delete this line",
      githubUrl: "TODO: GitHub URL, or delete this line",
    },
  ],

  // Certifications with verification links
  certifications: [
    {
      name: "TODO: first NVIDIA certificate name",
      issuer: "NVIDIA",
      date: "TODO: month and year",
      verifyUrl: "TODO: verification URL",
    },
    {
      name: "TODO: second NVIDIA certificate name",
      issuer: "NVIDIA",
      date: "TODO: month and year",
      verifyUrl: "TODO: verification URL",
    },
  ],

  // Education
  education: [
    {
      degree: "TODO: degree, e.g. BS in Computer Science",
      school: "Misamis University",
      location: "TODO: city",
      startYear: "TODO: year",
      endYear: "TODO: year or Expected year",
      notes: ["TODO: e.g. Dean's Lister, semesters", "TODO: or delete"],
    },
  ],

  // Awards
  awards: [
    {
      title: "TODO: CTF award title, e.g. Champion",
      event: "TODO: competition name",
      date: "TODO: month and year",
      description: "TODO: one line, or delete this line",
    },
    {
      title: "Dean's Lister",
      event: "Misamis University",
      date: "TODO: semesters or years",
    },
  ],

  // Training and seminars
  training: [
    {
      title: "TODO: seminar or training title",
      organizer: "TODO: organizer",
      date: "TODO: month and year",
    },
  ],
};
