// Single source of truth for all portfolio content.
// Both the page sections and the chatbot read from this file.
//
// Rules:
// - Only true facts. Do not invent projects, numbers, dates, or skills.
// - No phone number or home address. Email, LinkedIn, and GitHub only.
// - Every value starting with "TODO" is a placeholder you must replace.
// - To remove an optional field, delete the line (fields marked with ? are optional).

// ---------- Types ----------

// Icon names a section can show next to an item (the icons themselves are in components/icons.tsx)
export type IconName =
  | "ai"
  | "code"
  | "layers"
  | "database"
  | "shield"
  | "boxes"
  | "trophy"
  | "badge"
  | "graduation";

// A short fact shown as a chip in the hero
export type Highlight = {
  icon: IconName;
  text: string;
};

export type ContactLinks = {
  email: string;
  linkedin: string;
  github: string;
};

export type SkillGroup = {
  category: string;
  icon?: IconName;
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
  icon?: IconName; // shown in the project's header graphic when there is no image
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
  description?: string;
};

// No start date on purpose: the chatbot asks visitors to email about availability.
export type Availability = {
  location: string; // preferred work location, e.g. "Cebu City"
  workSetup: string; // e.g. "On-site, hybrid, or remote"
  targetRoles: string[];
};

export type Profile = {
  name: string;
  pronouns: string; // used by the chatbot, e.g. "he/him"
  title: string;
  pitch: string;
  highlights: Highlight[];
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
  pronouns: "he/him",
  title: "Junior AI Engineer / Junior Software Engineer",

  // One-line pitch under the title (about 15 to 25 words)
  pitch:
    "I turn ideas into working software: web apps, mobile apps, and AI features that people actually use.",

  // Short facts shown as chips in the hero
  highlights: [
    { icon: "trophy", text: "Team CTF Champion, CyberCONNECT 2025" },
    { icon: "badge", text: "2 NVIDIA certificates" },
    { icon: "graduation", text: "BS Information Technology" },
  ],

  // Contact links (no phone number)
  contact: {
    email: "suezowesly@gmail.com",
    linkedin: "https://www.linkedin.com/in/wesly-suezo-b60704450",
    github: "https://github.com/weslysuezo",
  },

  // Resume file in public/. The Download Resume button shows once the file is there.
  resumeUrl: "/resume.pdf",

  // Photo in public/images/. It shows in the About section once the file is there.
  photo: "/images/profile.jpg",
  photoAlt: "Portrait of Wesly Y. Suezo",

  // About section: 2 to 3 short paragraphs in your own words
  about: [
    "I'm a Bachelor of Science in Information Technology graduate from Misamis University, and I enjoy building practical software that solves real problems. My interests cover full-stack development, mobile apps, and artificial intelligence, and I like working across the whole system, from the database and API to the screen people actually use.",
    "My capstone, IntruGuard, is a real-time intruder alert system that connects CCTV cameras to a mobile app. It uses YOLOv8 to detect people, streams live video through MediaMTX, and sends instant alerts through Firebase. During my internship at Supporting Enterprises, Inc., I built an inventory and asset management system with Laravel, React, and MySQL. I also hold NVIDIA certificates in Fundamentals of Deep Learning and Building LLM Applications With Prompt Engineering, and I was part of Team MUCT-1, the champion of the 2025 CyberCONNECT Capture the Flag challenge, which shapes how I think about building secure software.",
    "I like trying new tools, learning fast, and turning ideas into working products. I'm open to on-site, hybrid, or remote roles in Cebu City as a junior software or AI engineer. Feel free to ask my chatbot about my work or send me a message.",
  ],

  // Job search details, used by the chatbot (city only, never a home address)
  availability: {
    location: "Cebu City",
    workSetup: "On-site, hybrid, or remote",
    targetRoles: ["Junior AI Engineer", "Junior Software Engineer"],
  },

  // Message in the Contact section
  callToAction:
    "I'm open to junior software and AI engineer roles in Cebu City, on-site, hybrid, or remote. To ask about my availability, or anything else, email me at suezowesly@gmail.com and I'll reply as soon as I can.",

  // Skills, grouped. List only skills you can talk about in an interview.
  skills: [
    {
      category: "AI and Machine Learning",
      icon: "ai",
      skills: [
        "YOLOv8",
        "Computer Vision",
        "Image Processing",
        "Deep Learning",
        "Prompt Engineering",
        "LLM Application Development",
        "OpenAI GPT",
        "Google Gemini",
        "NVIDIA Nemotron",
      ],
    },
    {
      category: "Programming Languages",
      icon: "code",
      skills: ["Python", "Java", "PHP", "JavaScript", "Dart", "SQL"],
    },
    {
      category: "Web and Mobile Development",
      icon: "layers",
      skills: ["HTML", "CSS", "React.js", "Laravel", "Express.js", "Flutter", "REST APIs"],
    },
    {
      category: "Databases, Cloud, and Tools",
      icon: "database",
      skills: ["MySQL", "PostgreSQL", "Firebase", "Cloudflare", "MediaMTX"],
    },
    {
      category: "Cybersecurity and Networking",
      icon: "shield",
      skills: [
        "Cybersecurity Fundamentals",
        "Firewall Configuration",
        "Unified Threat Management",
        "Networking",
        "System Administration",
      ],
    },
  ],

  // Work experience, newest first
  experience: [
    {
      role: "Intern, On-the-Job Training (OJT)",
      company: "Supporting Enterprises, Inc.",
      location: "Cebu City",
      startDate: "February 2026",
      endDate: "May 2026",
      highlights: [
        "Built a web-based inventory and asset management system that lets the company monitor, organize, and track its business assets.",
      ],
      tech: ["Laravel (PHP)", "React", "MySQL"],
    },
  ],

  // Projects, most impressive first
  projects: [
    {
      name: "IntruGuard",
      icon: "shield",
      problem:
        "Business owners cannot watch their CCTV cameras all day. IntruGuard detects people automatically and sends an alert to their phone right away.",
      description:
        "A real-time intruder alert system with a mobile app. Business owners can watch live CCTV streams and receive intruder alerts and event logs. Admins can register cameras and manage users. YOLOv8 detects human intruders in camera frames, MediaMTX converts the camera's RTSP stream to HLS for mobile viewing, a local API stores events in a MySQL database, Cloudflare connects the local server and database to the app online, and Firebase sends the push notifications.",
      tech: ["Flutter (Dart)", "Python", "YOLOv8", "MediaMTX", "Cloudflare", "Firebase", "MySQL"],
      // Shows once the file is in public/images/
      image: "/images/intruguard.png",
      imageAlt:
        "Conceptual framework diagram showing a CCTV camera feeding MediaMTX and YOLOv8 intruder detection, which connect through Cloudflare and a local API to a database, Firebase notifications, and a mobile app used by business owners and an admin.",
    },
    {
      name: "Inventory Management System",
      icon: "boxes",
      problem:
        "Companies need an organized way to monitor and track their assets and inventory instead of recording them by hand.",
      description:
        "A web-based inventory and asset management system for Supporting Enterprises, Inc., built during my internship.",
      tech: ["Laravel (PHP)", "React", "MySQL"],
    },
  ],

  // Certifications with verification links
  certifications: [
    {
      name: "Fundamentals of Deep Learning",
      issuer: "NVIDIA Certificate of Competency",
      date: "November 18, 2026",
      verifyUrl: "https://learn.nvidia.com/certificates?id=12oox9hORIqqJwXXOyRpww",
    },
    {
      name: "Building LLM Applications With Prompt Engineering",
      issuer: "NVIDIA Certificate of Competency",
      date: "November 19, 2026",
      verifyUrl: "https://learn.nvidia.com/certificates?id=8DOG0j4mSzONjY7J97IIOA",
    },
  ],

  // Education
  education: [
    {
      degree: "Bachelor of Science in Information Technology",
      school: "Misamis University",
      location: "Ozamiz City",
      startYear: "2022",
      endYear: "2026",
      notes: [
        "Capstone: IntruGuard, a real-time intruder alert system with mobile CCTV integration",
      ],
    },
  ],

  // Awards, most notable first
  awards: [
    {
      title: "Champion, Team MUCT-1",
      event: "CyberCONNECT: Capture the Flag (CTF) Training and Challenge",
      date: "August 30–31, 2025",
      description:
        "Team MUCT-1 of Misamis University won the two-day CTF challenge with 765 points, organized by the Department of Information and Communications Technology (DICT) Region 10.",
    },
    {
      title: "Dean's Lister",
      event: "Misamis University",
      date: "S.Y. 2023–2025",
    },
    {
      title: "Faculty's Lister",
      event: "Misamis University",
      date: "S.Y. 2022–2023",
    },
  ],

  // Training and seminars, newest first
  training: [
    {
      title: "NVIDIA AI Developer Bootcamp, Dasmariñas Edition",
      organizer: "NVIDIA, at De La Salle University – Dasmariñas",
      date: "November 18–20, 2026",
      description:
        "Fundamentals of Deep Learning, Building LLMs with Prompt Engineering, and AI-Assisted Coding. Certificate of Completion.",
    },
    {
      title: "CyberCONNECT: Capture the Flag (CTF) Training and Challenge",
      organizer: "DICT Region 10",
      date: "August 2025",
      description: "Certificate of Participation.",
    },
    {
      title:
        "Seminar on System Administration and Networking with emphasis on Unified Threat Management",
      organizer: "IMC, Misamis University",
      date: "2025",
    },
    {
      title: "Workshop on Internet of Things",
      organizer: "IMC, Misamis University",
      date: "2024",
    },
    {
      title: "Seminar on Cyber Security",
      organizer: "DICT Region 10",
      date: "2024",
    },
    {
      title: "CHEDx2.0: Expand, Exceed, Exemplify",
      organizer: "CHED, Davao City",
      date: "2024",
    },
  ],
};

