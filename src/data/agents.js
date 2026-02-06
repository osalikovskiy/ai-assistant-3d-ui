// src/data/agents.js

export const AGENTS = [
  // CHAT ··········································
  {
    id: "chatgpt-4o",
    name: "ChatGPT 4o",
    category: "Chat",
    pricing: "Paid",
    rating: 4.9,
    description:
      "General-purpose chat agent for reasoning, coding, writing, and creative work.",
    tags: ["Text", "Coding", "Research", "General"],
    url: "https://chat.openai.com/",
    capabilities: [
      "Advanced reasoning for complex tasks",
      "Multi-step coding and debugging",
      "Creative writing and content generation",
    ],
    useCases: [
      "Brainstorm 20 ideas for a new product launch.",
      "Review my React component and suggest improvements.",
      "Help me write a clear email to a client in English.",
    ],
  },
  {
    id: "claude-3-5-sonnet",
    name: "Claude 3.5 Sonnet",
    category: "Chat",
    pricing: "Freemium",
    rating: 4.8,
    description:
      "Chat agent optimized for long-form analysis, safe reasoning, and document-heavy workflows.",
    tags: ["Text", "Analysis", "Long-form"],
    url: "https://claude.ai/",
    capabilities: [
      "Analyze and summarize long documents",
      "Compare multiple versions of a text",
      "Help structure arguments and reports",
    ],
    useCases: [
      "Summarize a 40-page research paper into 5 bullet points.",
      "Compare two drafts of my startup pitch and highlight differences.",
      "Create a structured outline for a 20-minute presentation.",
    ],
  },
  {
    id: "gpt-mini-fast",
    name: "GPT Mini Fast",
    category: "Chat",
    pricing: "Free",
    rating: 4.4,
    description:
      "Lightweight chat agent for quick answers and casual conversations.",
    tags: ["Quick", "Lightweight"],
    url: "https://chat.openai.com/",
    capabilities: [
      "Instant Q&A",
      "Short form writing",
      "Simple coding snippets",
    ],
    useCases: [
      "Explain a JavaScript concept in one paragraph.",
      "Generate three catchy titles for my TikTok video.",
      "Answer simple questions about technologies or tools.",
    ],
  },

  // IMAGE ·········································
  {
    id: "dalle-studio",
    name: "DALL·E Studio",
    category: "Image",
    pricing: "Paid",
    rating: 4.7,
    description:
      "High-quality image generation studio for ads, key visuals, and branded concepts.",
    tags: ["Branding", "Key visual", "Advertising"],
    url: "https://openai.com/dall-e",
    capabilities: [
      "Generate detailed concept art from text prompts",
      "Create consistent brand visuals across a campaign",
      "Upscale and refine generated images",
    ],
    useCases: [
      "Create 3 hero images for my landing page with the same visual style.",
      "Generate ad banners for Instagram and TikTok in a monochrome aesthetic.",
      "Design a set of abstract backgrounds for presentations.",
    ],
  },
  {
    id: "midjourney-relay",
    name: "Midjourney Relay",
    category: "Image",
    pricing: "Paid",
    rating: 4.8,
    description:
      "Image-focused agent that helps you craft and iterate Midjourney prompts.",
    tags: ["Midjourney", "Prompts", "Art"],
    url: "https://www.midjourney.com/",
    capabilities: [
      "Transform vague ideas into strong prompts",
      "Generate multiple variations of the same concept",
      "Suggest style combinations and camera angles",
    ],
    useCases: [
      "Turn 'futuristic city' into 5 highly-detailed Midjourney prompts.",
      "Create product renders in a minimal studio lighting setup.",
      "Experiment with fashion editorial styles for lookbook images.",
    ],
  },
  {
    id: "logo-synth",
    name: "Logo Synth",
    category: "Image",
    pricing: "Freemium",
    rating: 4.3,
    description:
      "Agent specialized in generating and refining logo concepts and brand marks.",
    tags: ["Logo", "Branding"],
    url: "https://example.com/logo-synth",
    capabilities: [
      "Generate multiple logo concepts from a brand description",
      "Suggest typography and icon pairings",
      "Export logo variations in different ratios",
    ],
    useCases: [
      "Create 6 logo ideas for a minimal fashion brand.",
      "Generate wordmark variations for a tech startup.",
      "Explore symbol + wordmark combinations in monochrome.",
    ],
  },

  // VIDEO ·········································
  {
    id: "runway-director",
    name: "Runway Director",
    category: "Video",
    pricing: "Paid",
    rating: 4.6,
    description:
      "Video agent for AI-powered edits, cuts, and short-form content prep.",
    tags: ["Video editing", "Clips", "Social"],
    url: "https://runwayml.com/",
    capabilities: [
      "Generate short clips from longer videos",
      "Auto-cut dead air and filler words",
      "Add captions styled for TikTok / Reels",
    ],
    useCases: [
      "Cut a 30-minute podcast into 5 sharp clips for TikTok.",
      "Add dynamic captions with emojis for social media.",
      "Generate b-roll suggestions for a talking head video.",
    ],
  },
  {
    id: "storyboard-ai",
    name: "Storyboard AI",
    category: "Video",
    pricing: "Freemium",
    rating: 4.2,
    description:
      "Generates visual storyboards and shot lists for video production.",
    tags: ["Storyboard", "Pre-production"],
    url: "https://example.com/storyboard-ai",
    capabilities: [
      "Turn a script into a visual storyboard",
      "Propose camera angles and compositions",
      "Export shot lists for filming days",
    ],
    useCases: [
      "Convert a brand video script into a storyboard.",
      "Plan reels with clear shot-by-shot instructions.",
      "Visualize narrative flow for YouTube episodes.",
    ],
  },

  // CODE ··········································
  {
    id: "cursor-copilot",
    name: "Cursor Copilot",
    category: "Code",
    pricing: "Freemium",
    rating: 4.7,
    description:
      "Coding-focused agent embedded in your editor for refactors and new features.",
    tags: ["Coding", "Refactor", "Editor"],
    url: "https://cursor.sh/",
    capabilities: [
      "Explain complex legacy code",
      "Refactor large components step by step",
      "Generate new features from natural language",
    ],
    useCases: [
      "Refactor a messy React component into smaller pieces.",
      "Add pagination to an existing API endpoint.",
      "Explain how a particular class works in simple language.",
    ],
  },
  {
    id: "unit-test-generator",
    name: "Unit Test Generator",
    category: "Code",
    pricing: "Free",
    rating: 4.1,
    description:
      "Agent focused on creating test suites and edge cases for your codebase.",
    tags: ["Tests", "QA"],
    url: "https://example.com/unit-test-generator",
    capabilities: [
      "Generate unit tests for functions and components",
      "Propose edge cases and failure scenarios",
      "Suggest integration test plans",
    ],
    useCases: [
      "Add Jest tests for a complex helper function.",
      "Generate test cases for a login flow.",
      "Suggest boundary cases for payment logic.",
    ],
  },
  {
    id: "prompt-to-code",
    name: "Prompt to Code",
    category: "Code",
    pricing: "Freemium",
    rating: 4.3,
    description:
      "Turns natural language descriptions into code snippets or small apps.",
    tags: ["Rapid prototyping", "Snippets"],
    url: "https://example.com/prompt-to-code",
    capabilities: [
      "Generate starter code for pages and components",
      "Create small scripts and bots from descriptions",
      "Explain each step of generated code",
    ],
    useCases: [
      "Create a simple Express API from a textual spec.",
      "Generate a minimal landing page layout in React.",
      "Build a quick script for renaming files in bulk.",
    ],
  },

  // PRODUCTIVITY / WORKFLOWS ······················
  {
    id: "notion-brain",
    name: "Notion Brain",
    category: "Productivity",
    pricing: "Freemium",
    rating: 4.5,
    description:
      "Knowledge worker agent living on top of your Notion workspace.",
    tags: ["Docs", "Notes", "Knowledge"],
    url: "https://www.notion.so/",
    capabilities: [
      "Search across all your notes and docs",
      "Summarize project pages into next steps",
      "Generate meeting notes from bullet lists",
    ],
    useCases: [
      "Summarize all meeting notes from this week.",
      "Extract action items from a project page.",
      "Turn a messy set of bullets into a clean doc.",
    ],
  },
  {
    id: "email-guru",
    name: "Email Guru",
    category: "Productivity",
    pricing: "Free",
    rating: 4.2,
    description:
      "Agent for drafting, polishing, and categorizing emails across inboxes.",
    tags: ["Email", "Inbox", "Writing"],
    url: "https://example.com/email-guru",
    capabilities: [
      "Draft email replies in different tones",
      "Summarize long threads",
      "Suggest subject lines that increase open rate",
    ],
    useCases: [
      "Write a polite follow-up email to a late client.",
      "Summarize a 30-message email thread for my boss.",
      "Generate three subject line variants for a newsletter.",
    ],
  },
  {
    id: "meeting-notes-bot",
    name: "Meeting Notes Bot",
    category: "Productivity",
    pricing: "Paid",
    rating: 4.6,
    description:
      "Turns raw transcripts or bullet notes into structured meeting summaries.",
    tags: ["Meetings", "Summaries"],
    url: "https://example.com/meeting-notes-bot",
    capabilities: [
      "Summarize transcripts into decisions and tasks",
      "Highlight blockers and owners",
      "Propose follow-up questions",
    ],
    useCases: [
      "Turn a Zoom transcript into a one-page summary.",
      "Extract action items and owners from a meeting.",
      "Create a short recap for a client after a call.",
    ],
  },

  // DATA / ANALYTICS ······························
  {
    id: "data-analyst-lite",
    name: "Data Analyst Lite",
    category: "Productivity",
    pricing: "Freemium",
    rating: 4.4,
    description:
      "Spreadsheet and analytics agent for quick insights without heavy BI tools.",
    tags: ["Data", "Sheets", "Reports"],
    url: "https://example.com/data-analyst-lite",
    capabilities: [
      "Analyze CSV or spreadsheet data",
      "Generate charts and quick summaries",
      "Detect anomalies and trends",
    ],
    useCases: [
      "Analyze a CSV with ad performance and suggest winners.",
      "Detect unusual spikes in expenses.",
      "Generate a short plain-English report for a non-technical stakeholder.",
    ],
  },

  // SEO / CONTENT ·································
  {
    id: "seo-oracle",
    name: "SEO Oracle",
    category: "Productivity",
    pricing: "Paid",
    rating: 4.3,
    description:
      "Agent that helps with SEO briefs, keyword clusters, and on-page suggestions.",
    tags: ["SEO", "Content"],
    url: "https://example.com/seo-oracle",
    capabilities: [
      "Generate keyword clusters around a topic",
      "Suggest on-page optimizations",
      "Rewrite text for specific search intent",
    ],
    useCases: [
      "Create a keyword map for an AI tools blog.",
      "Suggest H1/H2 structure for a landing page.",
      "Rewrite copy for 'best AI tools for marketing' search intent.",
    ],
  },
  {
    id: "content-calendar-pro",
    name: "Content Calendar Pro",
    category: "Productivity",
    pricing: "Freemium",
    rating: 4.4,
    description:
      "Content planning agent for social media, blogs, and newsletters.",
    tags: ["Content", "Social", "Planning"],
    url: "https://example.com/content-calendar-pro",
    capabilities: [
      "Generate monthly content calendars",
      "Align posts with launches and campaigns",
      "Suggest variations per channel",
    ],
    useCases: [
      "Plan a 30-day content calendar for Instagram and LinkedIn.",
      "Align blog posts with an upcoming product launch.",
      "Generate post angles for the same topic in different tones.",
    ],
  },

  // META / HUB ····································
  {
    id: "ai-tools-hub-meta",
    name: "AI Tools Hub Meta Assistant",
    category: "Meta",
    pricing: "Free",
    rating: 4.6,
    description:
      "Internal meta-agent for navigating the AI Tools Hub and composing agent workflows.",
    tags: ["Directory", "Meta", "Workflows"],
    url: "https://example.com/ai-tools-hub",
    capabilities: [
      "Recommend agents from the directory based on tasks",
      "Combine multiple tools into staged workflows",
      "Help compare capabilities and pricing across agents",
    ],
    useCases: [
      "Suggest a combination of agents for content production pipeline.",
      "Find the best pair of chat + image agents for a small team.",
      "Design a workflow that goes from idea → script → visuals.",
    ],
  },
];