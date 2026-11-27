import { profile } from "@/data/profile";

// The file name a visitor's browser saves the resume as: "Wesly-Y-Suezo-Resume.pdf"
export const resumeDownloadName = `${profile.name.replace(/[^A-Za-z]+/g, "-")}-Resume.pdf`;
