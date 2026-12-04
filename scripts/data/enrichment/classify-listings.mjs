/**
 * Maps candidate metadata, tags, and descriptions into Siftly activities and category slugs.
 */
const KEYWORD_RULES = [
  {
    pattern:
      /\b(ai|llm|machine learning|neural network|gpt|diffusion|chatbot|osint|voice cloning|text-to-video|text-to-image|ai agent|artificial intelligence)\b/i,
    activities: ["coding"],
    categories: ["ai-machine-intelligence"],
  },
  {
    pattern:
      /\b(developer tool|ide|github|programming language|software framework|compiler|open-source|code editor|web application|application software)\b/i,
    activities: ["coding"],
    categories: ["developer-tooling"],
  },
  {
    pattern:
      /\b(graphic design|typography|type foundry|svg|figma|photography|illustration|ui design|whiteboard)\b/i,
    activities: ["fun"],
    categories: ["design-typography"],
  },
  {
    pattern:
      /\b(note-taking|task manager|project management|time tracking|calendar app|launcher)\b/i,
    activities: ["documents"],
    categories: ["productivity-focus"],
  },
  {
    pattern:
      /\b(pdf|word processor|spreadsheet|markdown|latex|typesetting|office suite|document converter)\b/i,
    activities: ["documents"],
    categories: ["documents-knowledge"],
  },
  {
    pattern:
      /\b(unit converter|calculator|json formatter|image compressor|regex tester|file converter|thesaurus|dictionary)\b/i,
    activities: ["documents"],
    categories: ["everyday-micro-utilities"],
  },
  {
    pattern:
      /\b(video streaming service|music streaming service|online video platform|podcast|screen recorder|cinema|movie streaming)\b/i,
    activities: ["streaming", "movies"],
    categories: ["media-video-production"],
  },
  {
    pattern:
      /\b(ebook|digital library|open library|online course|university|academic journal|openalex)\b/i,
    activities: ["learning"],
    categories: ["education-learning"],
  },
  {
    pattern: /\b(accounting|invoicing|financial service|tax software|billing platform)\b/i,
    activities: ["documents"],
    categories: ["business-ledger"],
  },
  {
    pattern: /\b(privacy|cybersecurity|vpn|password manager|encryption|tor browser|private search)\b/i,
    activities: ["privacy"],
    categories: ["privacy-encryption"],
  },
  {
    pattern: /\b(online marketplace|online shop|online store|online bookshop|ecommerce|e-commerce)\b/i,
    activities: ["shopping"],
    categories: ["shopping-commerce"],
  },
  {
    pattern: /\b(online game|browser game|video game|esports)\b/i,
    activities: ["games"],
    categories: ["news-games-sports"],
  },
  {
    pattern: /\b(sports news|football league|cricket|basketball|tennis|olympic|news agency|daily newspaper)\b/i,
    activities: ["fun"],
    categories: ["news-games-sports"],
  },
  { pattern: /\b(anime|manga)\b/i, activities: ["anime"], categories: ["media-video-production"] },
];

export function classifyCandidate(candidate) {
  const haystack = [
    candidate.name,
    candidate.description,
    ...(candidate.tags ?? []),
    ...(candidate.categories ?? []),
  ]
    .filter(Boolean)
    .join(" ");

  const activities = new Set(candidate.activities ?? []);
  const categories = new Set(candidate.categories ?? []);

  for (const rule of KEYWORD_RULES) {
    if (rule.pattern.test(haystack)) {
      for (const a of rule.activities) activities.add(a);
      for (const c of rule.categories) categories.add(c);
    }
  }

  return {
    ...candidate,
    activities: [...activities],
    categories: [...categories],
  };
}
