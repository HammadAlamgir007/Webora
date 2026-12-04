/**
 * Maps candidate metadata, tags, and descriptions into Webora activities and category slugs.
 */
const KEYWORD_RULES = [
  { pattern: /\b(ai|llm|machine learning|neural|gpt|diffusion|chatbot|osint|voice cloning|text-to-video|text-to-image|ai agent)\b/i, activities: ["coding"], categories: ["ai-machine-intelligence"] },
  { pattern: /\b(code|developer|ide|github|api|programming|software|framework|open-source)\b/i, activities: ["coding"], categories: ["developer-tooling"] },
  { pattern: /\b(design|typography|font|svg|figma|photo|photography|illustration|ui)\b/i, activities: ["fun"], categories: ["design-typography"] },
  { pattern: /\b(pdf|document|spreadsheet|word processor|markdown|slides|office|converter)\b/i, activities: ["documents"], categories: ["document-pdf-tools"] },
  { pattern: /\b(video|stream|cinema|movie|film|tv|podcast|music|audio)\b/i, activities: ["streaming", "movies"], categories: ["media-video-production"] },
  { pattern: /\b(book|ebook|library|libraries|literature|novel|open library|reading)\b/i, activities: ["books"], categories: ["education-learning"] },
  { pattern: /\b(course|learn|education|university|academic|journal|research|openalex)\b/i, activities: ["learning"], categories: ["education-learning"] },
  { pattern: /\b(privacy|security|vpn|cybersecurity|password|encryption|tor)\b/i, activities: ["privacy"], categories: ["security-privacy"] },
  { pattern: /\b(shop|store|marketplace|ecommerce|e-commerce|retail|commerce)\b/i, activities: ["shopping"], categories: [] },
  { pattern: /\b(game|gaming|esports)\b/i, activities: ["games"], categories: [] },
  { pattern: /\b(sport|football|cricket|basketball|tennis|olympic)\b/i, activities: ["sports"], categories: [] },
  { pattern: /\b(anime|manga)\b/i, activities: ["anime"], categories: [] },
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
