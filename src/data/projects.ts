export interface Project {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  images: string[];
  tags: string[];
  github?: string;
  link?: string;
  // Button text for `link`. Defaults to "Visit site".
  linkLabel?: string;
  // A talk, award, or listing worth a line of its own.
  highlight?: { label: string; href: string };
  caseStudyPath?: string;
  // Product page on this site, for apps I distribute.
  appPath?: string;
}

// Carousel order: the first card is the one a visitor lands on.
export const projects: Project[] = [
  {
    id: "suyo",
    name: "Suyo",
    shortDescription: "Personal AI assistant you own, always on",
    fullDescription:
      "Suyo is a personal AI assistant with a computer of its own, always on. It keeps an eye on your mail, calendar, accounts, and anything else you point it at, tells you when something needs your attention, and does work for you with its own tools and browser, asking before anything that matters.",
    images: ["/assets/suyo.jpeg"],
    tags: ["TypeScript", "Node.js", "Claude Agent SDK", "Electron", "MCP"],
    link: "https://heysuyo.com/",
  },
  {
    id: "whiteboard",
    name: "Whiteboard",
    shortDescription:
      "Real-time AI note-taking and diagramming tool for online meetings",
    fullDescription:
      "A live note-taking board for online meetings. It reads the transcript of a meeting in progress and keeps a running agenda on screen, and sketches a diagram when the conversation turns to a process or a data model.",
    images: ["/assets/whiteboard-notes.png", "/assets/whiteboard-diagram.png"],
    tags: ["TypeScript", "React", "Hono", "Vercel AI SDK", "Fireflies"],
    caseStudyPath: "/case-studies/whiteboard",
  },
  {
    id: "servicenow-docs-mcp",
    name: "ServiceNow Docs MCP",
    shortDescription: "Hosted MCP server for ServiceNow documentation search",
    fullDescription:
      "A Python MCP server that gives AI agents semantic search over 287k chunks of ServiceNow documentation, with product-bundle filtering, full-page reconstruction, and both local stdio and hosted HTTP transports.",
    images: ["/assets/sn-doc-mcp-demo.png"],
    tags: ["Python", "MCP", "RAG", "ChromaDB", "Fly.io"],
    github: "https://github.com/hunterphillips/sn-docs-mcp",
    caseStudyPath: "/case-studies/servicenow-docs-mcp",
  },
  {
    id: "realign",
    name: "Realign",
    shortDescription: "macOS menu bar app that restores saved window layouts",
    fullDescription:
      "A macOS menu bar app that resets your window positions and sizing back to a saved layout. Arrange and save your windows, then restore them with a keyboard shortcut or automatically when you plug in or unplug external monitors. Keeps one layout for the laptop and one for each set of external monitors.",
    images: ["/assets/realign.png"],
    tags: ["Swift", "AppKit", "Accessibility API", "macOS", "Homebrew"],
    github: "https://github.com/hunterphillips/realign",
    appPath: "/apps/realign",
  },
  {
    id: "email-writer",
    name: "Email Writer",
    shortDescription: "Fine-tuning pipeline to write emails in your style",
    fullDescription: "Fine-tune a model to respond to emails in your style.",
    images: ["/assets/email-writer.png"],
    tags: ["Python", "OpenAI", "Streamlit", "Fine-tuning"],
    github: "https://github.com/hunterphillips/email-writer",
    highlight: {
      label: "Featured speaker at AI Tinkerers",
      href: "https://aitinkerers.org/badge/bdg_YNw2_XiHgPKtjI8",
    },
  },
  {
    id: "font-tester",
    name: "Font Tester",
    shortDescription: "Chrome extension to preview a webpage with Google Fonts",
    fullDescription:
      "Chrome extension to preview any webpage with different Google Fonts applied in real-time, without touching the site's code. Available on the Chrome Web Store.",
    images: ["/assets/fontTester.jpeg"],
    tags: ["JavaScript", "Chrome Extension", "Google Fonts API"],
    github: "https://github.com/hunterphillips/font-tester",
    link: "https://chromewebstore.google.com/detail/font-tester/imccahjhfnnifmcmfelbcijnilebgggg",
    linkLabel: "Chrome Web Store",
  },
  {
    id: "feather",
    name: "Feather",
    shortDescription: "Lightweight chat interface for LLMs",
    fullDescription:
      "A lightweight chat interface for LLMs. Designed as a minimalist alternative to Open WebUI or LibreChat.",
    images: ["/assets/feather.png"],
    tags: ["React", "TypeScript", "Tailwind", "Express", "Vercel AI SDK"],
    github: "https://github.com/hunterphillips/feather",
  },
  {
    id: "countdown",
    name: "Countdown",
    shortDescription: "Real-time countdown to your estimated death",
    fullDescription:
      "Productivity desktop application that uses demographic information, health metrics, and the World Population API to generate a running clock counting down to the precise moment you'll drop dead.",
    images: ["/assets/clock-screenshot.jpeg"],
    tags: ["Electron", "AngularJS", "Chart.js"],
    github: "https://github.com/hunterphillips/countdown",
  },
];
