// Text shown in the chat widget. The bot's actual knowledge comes from profile.ts.

import { profile } from "./profile";

const firstName = profile.name.split(" ")[0];

export const chatText = {
  title: `Ask about ${firstName}`,
  welcome: `Hi! I'm an AI assistant that answers questions about ${profile.name}: skills, projects, experience, and target roles. What would you like to know?`,
  // Free-tier Gemini chats may be used by Google to improve its products, so visitors are warned.
  disclaimer:
    "Please don't type personal or sensitive information. Chats are processed by Google Gemini and may be used to improve Google's products. AI answers can be wrong.",
  placeholder: `Ask a question about ${firstName}...`,
};

// Clickable example questions shown before the first message
export const suggestedQuestions = [
  `What projects has ${firstName} built?`,
  `What are ${firstName}'s main skills?`,
  `What roles is ${firstName} looking for?`,
  `How can I contact ${firstName}?`,
];
