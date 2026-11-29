import type { BackdropName } from "./backdrops";

export type ActivitySlug =
  | "movies" | "books" | "documents" | "sports" | "streaming" | "anime"
  | "games" | "shopping" | "coding" | "privacy" | "learning" | "fun";

export interface Activity {
  slug: ActivitySlug;
  title: string;
  summary: string;
  /** A sentence a visitor might type. */
  example: string;
  backdrop: BackdropName;
  /** Words that clearly mean this activity. */
  strong: string[];
  /** Words that hint at it but are shared with other activities. */
  weak: string[];
  notice?: string;
}

const LEGAL_ONLY =
  "Only official and legal services are listed. Downloads are marked only where the service itself offers them.";

export const ACTIVITIES: Activity[] = [
  {
    slug: "movies",
    title: "Movies & TV",
    summary: "Films, series, documentaries, live TV and where to watch them.",
    example: "I want to watch movies",
    backdrop: "lilac",
    strong: ["movie", "film", "tv", "series", "documentary", "cinema", "drama"],
    weak: ["watch", "show", "episode"],
    notice: LEGAL_ONLY,
  },
  {
    slug: "books",
    title: "Books & Reading",
    summary: "Free ebooks, audiobooks, libraries, papers and bookstores.",
    example: "I want to read free books",
    backdrop: "sand",
    strong: ["book", "ebook", "audiobook", "novel", "library", "libraries", "bookstore", "bookshop"],
    weak: ["read", "paper", "literature"],
    notice: LEGAL_ONLY,
  },
  {
    slug: "documents",
    title: "Documents",
    summary: "Create, edit, convert, sign and compress your files.",
    example: "Find free PDF editing websites",
    backdrop: "sky",
    strong: ["pdf", "document", "spreadsheet", "excel", "powerpoint", "presentation", "resume", "docx"],
    weak: ["convert", "compress", "merge", "sign", "edit", "word", "file"],
  },
  {
    slug: "sports",
    title: "Sports",
    summary: "Official broadcasters, live scores, schedules and news.",
    example: "Watch live football",
    backdrop: "sage",
    strong: ["sport", "football", "soccer", "cricket", "basketball", "tennis", "boxing", "olympic"],
    weak: ["match", "score", "league"],
    notice: LEGAL_ONLY,
  },
  {
    slug: "streaming",
    title: "Streaming & Music",
    summary: "Live streams, videos, music, podcasts and radio.",
    example: "Listen to music online",
    backdrop: "peach",
    strong: ["music", "podcast", "radio", "livestream", "streamer", "song"],
    weak: ["stream", "live", "video", "listen"],
  },
  {
    slug: "anime",
    title: "Anime & Manga",
    summary: "Licensed anime, official manga, databases and news.",
    example: "Find anime streaming platforms",
    backdrop: "lilac",
    strong: ["anime", "manga"],
    weak: [],
    notice: LEGAL_ONLY,
  },
  {
    slug: "games",
    title: "Online Games",
    summary: "Browser games, chess, puzzles and game stores.",
    example: "Play games without downloading",
    backdrop: "sky",
    strong: ["game", "gaming", "chess", "puzzle", "multiplayer"],
    weak: ["play"],
  },
  {
    slug: "shopping",
    title: "Shopping",
    summary: "Online stores around the world, grouped by country.",
    example: "Find online stores in Japan",
    backdrop: "peach",
    strong: ["shop", "store", "buy", "marketplace", "shopping"],
    weak: ["order", "price", "deal"],
  },
  {
    slug: "coding",
    title: "Coding",
    summary: "Editors, browser IDEs, documentation and code hosting.",
    example: "Find IDEs for coding online",
    backdrop: "sage",
    strong: ["code", "coding", "ide", "developer", "programming", "python", "javascript", "compiler"],
    weak: ["api", "hosting", "editor"],
  },
  {
    slug: "privacy",
    title: "Privacy",
    summary: "Private search, browsers, VPNs and secure messaging.",
    example: "Browse the web anonymously",
    backdrop: "sand",
    strong: ["privacy", "private", "anonymous", "anonymously", "vpn", "tor", "incognito"],
    weak: ["secure", "security", "tracking", "browse"],
    notice: "These tools reduce tracking. None of them makes you completely anonymous.",
  },
  {
    slug: "learning",
    title: "Learning",
    summary: "Free courses, school subjects, languages and tutorials.",
    example: "Learn a new language",
    backdrop: "sky",
    strong: ["learn", "course", "study", "tutorial", "education", "lesson"],
    weak: ["language", "school", "university"],
  },
  {
    slug: "fun",
    title: "Fun & Explore",
    summary: "Experiments, quizzes, virtual visits and curious corners.",
    example: "I am bored, show me something fun",
    backdrop: "peach",
    strong: ["fun", "bored", "quiz", "quizzes", "experiment", "interesting"],
    weak: ["explore", "weird", "relax"],
  },
];

export type CountryCode = "pk" | "us" | "gb" | "jp" | "ae" | "de";

export interface Country {
  code: CountryCode;
  name: string;
  names: string[];
  /** Ignored for learning searches, where they usually mean a language. */
  adjectives: string[];
}

export const COUNTRIES: Country[] = [
  { code: "pk", name: "Pakistan", names: ["pakistan"], adjectives: ["pakistani"] },
  { code: "us", name: "United States", names: ["usa", "united states", "america"], adjectives: ["american"] },
  { code: "gb", name: "United Kingdom", names: ["uk", "united kingdom", "britain", "england"], adjectives: ["british"] },
  { code: "jp", name: "Japan", names: ["japan"], adjectives: ["japanese"] },
  { code: "ae", name: "UAE", names: ["uae", "emirates", "dubai"], adjectives: ["emirati"] },
  { code: "de", name: "Germany", names: ["germany"], adjectives: ["german"] },
];

export const getActivity = (slug: string) => ACTIVITIES.find((a) => a.slug === slug);
export const getCountry = (code: string) => COUNTRIES.find((c) => c.code === code);
