// Text shown in the chat widget. The bot's actual knowledge comes from profile.ts.

import { profile } from "./profile";

const firstName = profile.name.split(" ")[0];

export const chatText = {
  title: `Ask about ${firstName}`,
  welcome: `Hi! I'm an AI assistant that answers questions about ${profile.name}: skills, projects, experience, and availability. What would you like to know?`,
  disclaimer: "AI answers can be wrong. Confirm important details by email.",
  placeholder: `Ask a question about ${firstName}...`,
};

// Clickable example questions shown before the first message
export const suggestedQuestions = [
  `What projects has ${firstName} built?`,
  `What are ${firstName}'s main skills?`,
  `Is ${firstName} available in January?`,
  `How can I contact ${firstName}?`,
];
