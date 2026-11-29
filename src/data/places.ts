/**
 * Websites listed by what a visitor wants to do.
 *
 * First draft written from general knowledge: price, downloads and
 * availability have NOT been checked on each site. List legal services only.
 * Keep this file free of runtime imports so scripts/data can load it.
 */
import type { ActivitySlug, CountryCode } from "./activities";

export type Cost = "Free" | "Free + paid" | "Paid";

export interface Place {
  name: string;
  domain: string;
  url: string;
  activities: ActivitySlug[];
  summary: string;
  /** Left out for stores, where the price depends on what you buy. */
  cost?: Cost;
  /** What you get there. "In browser" means nothing needs installing. */
  offers: string[];
  /** Official download support: real files, or offline use inside the app. */
  downloads?: "Files" | "In app";
  /** Left out for international services; their availability still varies. */
  countries?: CountryCode[];
}

type Extra = Pick<Place, "cost" | "downloads" | "countries">;

/** `address` is a domain, optionally followed by a path. */
function place(
  activities: ActivitySlug[],
  name: string,
  address: string,
  summary: string,
  offers: string[],
  extra: Extra = {}
): Place {
  return {
    activities,
    name,
    domain: address.split("/")[0].replace(/^www\./, ""),
    url: `https://${address}`,
    summary,
    offers,
    ...extra,
  };
}

const free: Extra = { cost: "Free" };
const mixed: Extra = { cost: "Free + paid" };
const paid: Extra = { cost: "Paid" };
const at = (...countries: CountryCode[]): Extra => ({ countries });

export const PLACES: Place[] = [
  // Movies and TV
  place(["movies", "anime"], "Netflix", "netflix.com", "Subscription films, series, documentaries and anime.", ["Movies", "Series", "Anime"], { ...paid, downloads: "In app" }),
  place(["movies"], "Disney+", "disneyplus.com", "Subscription films and series from Disney's studios.", ["Movies", "Series", "Documentaries"], { ...paid, downloads: "In app" }),
  place(["movies"], "Prime Video", "primevideo.com", "Amazon's streaming service with rentals and purchases.", ["Movies", "Series", "Rentals"], { ...paid, downloads: "In app" }),
  place(["movies"], "Apple TV", "tv.apple.com", "Apple's original shows plus films to rent or buy.", ["Movies", "Series", "Rentals"], { ...paid, downloads: "In app" }),
  place(["movies"], "Tubi", "tubitv.com", "Free films and series supported by adverts.", ["Movies", "Series"], free),
  place(["movies"], "Pluto TV", "pluto.tv", "Free live channels and on-demand shows with adverts.", ["Live TV", "Movies", "Series"], free),
  place(["movies"], "Plex", "plex.tv", "Free films and live TV, plus a player for your own library.", ["Movies", "Live TV"], mixed),
  place(["movies"], "Kanopy", "kanopy.com", "Films through participating libraries and universities.", ["Movies", "Documentaries"], free),
  place(["movies", "books"], "Internet Archive", "archive.org", "Public-domain films, books, audio and more.", ["Movies", "Documentaries", "Ebooks", "Audio"], { ...free, downloads: "Files" }),
  place(["movies"], "JustWatch", "justwatch.com", "Shows which services carry a film or series in your country.", ["Where to watch", "Movies", "Series"], free),
  place(["movies"], "Hulu", "www.hulu.com", "Subscription series and films.", ["Series", "Movies"], { ...paid, ...at("us") }),
  place(["movies"], "PBS", "pbs.org", "American public television programmes and documentaries.", ["Documentaries", "Series"], { ...mixed, ...at("us") }),
  place(["movies"], "BBC iPlayer", "bbc.co.uk/iplayer", "BBC programmes. A UK TV licence is required.", ["Series", "Live TV", "Documentaries"], { ...free, downloads: "In app", ...at("gb") }),
  place(["movies"], "ITVX", "itv.com", "ITV's shows, films and live channels.", ["Series", "Live TV"], { ...mixed, ...at("gb") }),
  place(["movies"], "Channel 4", "channel4.com", "Channel 4's shows on demand and live.", ["Series", "Live TV"], { ...mixed, ...at("gb") }),
  place(["movies"], "TVer", "tver.jp", "Catch-up television from Japanese broadcasters.", ["Series", "Catch-up TV"], { ...free, ...at("jp") }),
  place(["movies"], "ABEMA", "abema.tv", "Japanese live channels and on-demand video.", ["Live TV", "Series", "Anime"], { ...mixed, ...at("jp") }),
  place(["movies"], "U-NEXT", "video.unext.jp", "Japanese subscription video service.", ["Movies", "Series"], { ...paid, ...at("jp") }),
  place(["movies"], "Shahid", "shahid.mbc.net", "Arabic series, films and live channels.", ["Series", "Movies", "Live TV"], { ...mixed, ...at("ae") }),
  place(["movies"], "OSN+", "osnplus.com", "Subscription films and series for the Middle East.", ["Movies", "Series"], { ...paid, ...at("ae") }),
  place(["movies", "sports"], "Tamasha", "tamashaweb.com", "Pakistani live TV, sport and shows.", ["Live TV", "Live sports", "Cricket"], { ...mixed, ...at("pk") }),
  place(["movies", "sports"], "Tapmad", "tapmad.com", "Live sport and television in Pakistan.", ["Live sports", "Live TV", "Cricket", "Football"], { ...mixed, ...at("pk") }),
  place(["movies"], "ARD Mediathek", "ardmediathek.de", "German public broadcaster's video library.", ["Series", "Documentaries", "Live TV"], { ...free, ...at("de") }),
  place(["movies"], "ZDF", "zdf.de", "German public television on demand and live.", ["Series", "Documentaries", "Live TV"], { ...free, ...at("de") }),

  // Books and reading
  place(["books"], "Project Gutenberg", "gutenberg.org", "Public-domain ebooks to read online or download.", ["Ebooks", "Classics", "In browser"], { ...free, downloads: "Files" }),
  place(["books"], "Standard Ebooks", "standardebooks.org", "Carefully formatted public-domain ebooks.", ["Ebooks", "Classics"], { ...free, downloads: "Files" }),
  place(["books"], "Open Library", "openlibrary.org", "A book catalogue with ebooks you can borrow.", ["Library", "Borrow", "Ebooks", "In browser"], free),
  place(["books"], "LibriVox", "librivox.org", "Volunteer-read audiobooks of public-domain works.", ["Audiobooks", "Classics"], { ...free, downloads: "Files" }),
  place(["books"], "Libby", "libbyapp.com", "Borrow ebooks and audiobooks with a library card.", ["Library", "Ebooks", "Audiobooks"], { ...free, downloads: "In app" }),
  place(["books"], "Wikisource", "wikisource.org", "A free library of source texts.", ["Classics", "Documents", "In browser"], free),
  place(["books"], "arXiv", "arxiv.org", "Open research papers in science and mathematics.", ["Research papers"], { ...free, downloads: "Files" }),
  place(["books"], "Google Books", "books.google.com", "Search inside books, preview them and find copies.", ["Book search", "Previews", "In browser"], mixed),
  place(["books"], "Kindle Cloud Reader", "read.amazon.com", "Read your Kindle books in a browser.", ["Ebooks", "In browser"], paid),
  place(["books"], "Kobo", "kobo.com", "Ebook and audiobook store.", ["Bookstore", "Ebooks", "Audiobooks"], { ...paid, downloads: "In app" }),
  place(["books"], "Audible", "audible.com", "Audiobook subscription and store.", ["Audiobooks"], { ...paid, downloads: "In app" }),
  place(["books", "shopping"], "Bookshop.org", "bookshop.org", "Buy books and support independent bookshops.", ["Bookstore", "Print books"], paid),
  place(["books", "shopping"], "Barnes & Noble", "barnesandnoble.com", "American bookstore.", ["Bookstore", "Print books"], { ...paid, ...at("us") }),
  place(["books", "shopping"], "Waterstones", "waterstones.com", "British bookstore.", ["Bookstore", "Print books"], { ...paid, ...at("gb") }),
  place(["books", "shopping"], "Kinokuniya", "www.kinokuniya.co.jp", "Japanese bookstore chain.", ["Bookstore", "Print books", "Manga"], { ...paid, ...at("jp") }),
  place(["books", "anime"], "BookWalker", "bookwalker.jp", "Japanese ebook and manga store.", ["Bookstore", "Manga", "Ebooks"], { ...paid, downloads: "In app", ...at("jp") }),
  place(["books", "shopping"], "Kinokuniya UAE", "uae.kinokuniya.com", "Large bookstore serving the UAE.", ["Bookstore", "Print books"], { ...paid, ...at("ae") }),
  place(["books", "shopping"], "Liberty Books", "libertybooks.com", "Pakistani online bookstore.", ["Bookstore", "Print books"], { ...paid, ...at("pk") }),
  place(["books", "shopping"], "Readings", "readings.com.pk", "Bookstore based in Lahore.", ["Bookstore", "Print books"], { ...paid, ...at("pk") }),
  place(["books", "shopping"], "Thalia", "thalia.de", "German bookstore.", ["Bookstore", "Print books", "Ebooks"], { ...paid, ...at("de") }),

  // Documents
  place(["documents"], "Google Docs", "docs.google.com", "Write and share documents with others.", ["Documents", "In browser"], free),
  place(["documents"], "Microsoft 365", "office.com", "Word, Excel and PowerPoint online and installed.", ["Word", "Excel", "PowerPoint", "In browser"], mixed),
  place(["documents"], "LibreOffice", "libreoffice.org", "Open-source office suite you install.", ["Documents", "Spreadsheets", "Open source"], { ...free, downloads: "Files" }),
  place(["documents"], "ONLYOFFICE", "onlyoffice.com", "Office editors you can use online or host yourself.", ["Documents", "Spreadsheets", "Open source"], mixed),
  place(["documents"], "PDF24", "pdf24.org", "Free tools for editing and compressing PDFs.", ["PDF edit", "PDF compress", "PDF convert", "In browser"], free),
  place(["documents"], "iLovePDF", "ilovepdf.com", "Merge, split, compress and convert PDFs.", ["PDF merge", "PDF compress", "PDF convert", "In browser"], mixed),
  place(["documents"], "Smallpdf", "smallpdf.com", "Compress, convert and sign PDFs.", ["PDF compress", "PDF convert", "E-sign", "In browser"], mixed),
  place(["documents"], "Adobe Acrobat online", "adobe.com/acrobat/online.html", "Adobe's web tools for PDFs.", ["PDF edit", "E-sign", "In browser"], mixed),
  place(["documents"], "Stirling PDF", "stirlingpdf.com", "Open-source PDF toolkit you can host yourself.", ["PDF edit", "Open source"], mixed),
  place(["documents"], "CloudConvert", "cloudconvert.com", "Convert files between many formats.", ["File convert", "In browser"], mixed),
  place(["documents"], "Docusign", "docusign.com", "Send and sign agreements electronically.", ["E-sign", "In browser"], paid),

  // Sports
  place(["sports"], "BBC Sport", "bbc.com/sport", "Sports news, scores and fixtures.", ["News", "Scores", "Football", "Cricket"], free),
  place(["sports"], "ESPN", "espn.com", "Scores, news and live sport.", ["News", "Scores", "Live sports", "Basketball"], mixed),
  place(["sports"], "DAZN", "dazn.com", "Subscription live sport.", ["Live sports", "Football", "Boxing"], paid),
  place(["sports"], "Sky Sports", "skysports.com", "British sports news and paid live coverage.", ["Live sports", "Football", "Cricket", "News"], { ...mixed, ...at("gb") }),
  place(["sports"], "FIFA", "fifa.com", "World football news, fixtures and rankings.", ["Football", "Scores", "News"], free),
  place(["sports"], "Olympics", "olympics.com", "Olympic sports, results and replays.", ["Olympic sports", "Replays", "News"], free),
  place(["sports"], "ICC", "icc-cricket.com", "Official international cricket news and results.", ["Cricket", "Scores", "News"], free),
  place(["sports"], "ESPNcricinfo", "espncricinfo.com", "Ball-by-ball cricket coverage.", ["Cricket", "Live scores"], free),
  place(["sports"], "Cricbuzz", "cricbuzz.com", "Cricket scores and news.", ["Cricket", "Live scores"], free),
  place(["sports"], "Flashscore", "flashscore.com", "Live scores across many sports.", ["Live scores", "Football", "Tennis"], free),
  place(["sports"], "Sofascore", "sofascore.com", "Live scores and match statistics.", ["Live scores", "Football", "Basketball"], free),

  // Streaming and music
  place(["streaming", "movies", "learning"], "YouTube", "youtube.com", "Videos, live streams and music.", ["Videos", "Live streams", "Music", "In browser"], { ...mixed, downloads: "In app" }),
  place(["streaming"], "Twitch", "twitch.tv", "Live streams, mostly games and chat.", ["Live streams", "Gaming", "In browser"], mixed),
  place(["streaming"], "Vimeo", "vimeo.com", "Video hosting for creators.", ["Videos", "Live streams", "In browser"], mixed),
  place(["streaming"], "Dailymotion", "dailymotion.com", "Video sharing.", ["Videos", "In browser"], free),
  place(["streaming"], "Spotify", "spotify.com", "Music and podcasts.", ["Music", "Podcasts"], { ...mixed, downloads: "In app" }),
  place(["streaming"], "Apple Music", "music.apple.com", "Subscription music.", ["Music"], { ...paid, downloads: "In app" }),
  place(["streaming"], "SoundCloud", "soundcloud.com", "Music and audio from independent creators.", ["Music", "Podcasts", "In browser"], mixed),
  place(["streaming"], "Bandcamp", "bandcamp.com", "Buy music directly from artists.", ["Music", "Music downloads"], { ...mixed, downloads: "Files" }),
  place(["streaming", "fun"], "Radio Garden", "radio.garden", "Spin a globe and listen to live radio.", ["Live radio", "In browser"], free),

  // Anime and manga
  place(["anime"], "Crunchyroll", "crunchyroll.com", "Subscription anime streaming.", ["Anime", "Simulcasts"], { ...paid, downloads: "In app" }),
  place(["anime"], "HIDIVE", "hidive.com", "Subscription anime streaming.", ["Anime"], paid),
  place(["anime"], "RetroCrush", "retrocrush.tv", "Classic anime.", ["Anime", "Classics"], mixed),
  place(["anime"], "Muse Asia", "youtube.com/@MuseAsia", "Licensed anime on YouTube in parts of Asia.", ["Anime", "Official channel", "In browser"], free),
  place(["anime"], "MANGA Plus", "mangaplus.shueisha.co.jp", "Official manga from the publisher Shueisha.", ["Manga", "In browser"], mixed),
  place(["anime"], "VIZ", "viz.com", "Licensed manga in English.", ["Manga", "In browser"], mixed),
  place(["anime"], "MyAnimeList", "myanimelist.net", "Track and review anime and manga.", ["Database", "Reviews", "Community"], free),
  place(["anime"], "AniList", "anilist.co", "Discover and track anime and manga.", ["Database", "Tracking"], free),
  place(["anime"], "Anime News Network", "animenewsnetwork.com", "Anime industry news and encyclopedia.", ["News", "Database"], free),

  // Games
  place(["games"], "Poki", "poki.com", "Free games that run in the browser.", ["Casual games", "In browser"], free),
  place(["games"], "CrazyGames", "crazygames.com", "Browser games, including multiplayer.", ["Multiplayer", "In browser"], free),
  place(["games"], "itch.io", "itch.io", "Independent games to play or download.", ["Indie games", "In browser"], { ...mixed, downloads: "Files" }),
  place(["games"], "Newgrounds", "newgrounds.com", "Community games and animation.", ["Indie games", "Animation", "In browser"], free),
  place(["games"], "Lichess", "lichess.org", "Free, open-source online chess.", ["Chess", "Multiplayer", "In browser"], free),
  place(["games"], "Chess.com", "chess.com", "Chess games, puzzles and lessons.", ["Chess", "Puzzles", "In browser"], mixed),
  place(["games"], "Wordle", "nytimes.com/games/wordle", "A daily word puzzle.", ["Puzzle", "In browser"], free),
  place(["games", "fun"], "Sporcle", "sporcle.com", "Quizzes on almost any subject.", ["Quizzes", "In browser"], free),
  place(["games"], "Steam", "store.steampowered.com", "Large store for computer games.", ["PC games", "Game store"], { ...mixed, downloads: "In app" }),
  place(["games"], "Epic Games Store", "store.epicgames.com", "Computer game store.", ["PC games", "Game store"], { ...mixed, downloads: "In app" }),
  place(["games"], "GOG", "gog.com", "Games sold without copy protection.", ["PC games", "Game store"], { ...mixed, downloads: "Files" }),

  // Shopping
  place(["shopping"], "eBay", "ebay.com", "Marketplace for new and used goods.", ["Marketplace", "Used goods"]),
  place(["shopping"], "AliExpress", "aliexpress.com", "Marketplace that ships to many countries.", ["Marketplace", "Electronics"]),
  place(["shopping"], "Etsy", "etsy.com", "Handmade, vintage and craft goods.", ["Handmade", "Vintage"]),
  place(["shopping"], "Daraz", "daraz.pk", "Pakistani online marketplace.", ["Marketplace", "Electronics", "Fashion"], at("pk")),
  place(["shopping"], "PriceOye", "priceoye.pk", "Phones and electronics in Pakistan.", ["Electronics", "Phones"], at("pk")),
  place(["shopping"], "Telemart", "telemart.pk", "Pakistani online store.", ["Electronics", "Home"], at("pk")),
  place(["shopping"], "Khaadi", "pk.khaadi.com", "Pakistani clothing brand.", ["Fashion"], at("pk")),
  place(["shopping"], "Amazon", "amazon.com", "General online store.", ["Marketplace", "Everything"], at("us")),
  place(["shopping"], "Walmart", "walmart.com", "Groceries and general goods.", ["Groceries", "Home"], at("us")),
  place(["shopping"], "Target", "target.com", "General retailer.", ["Home", "Fashion"], at("us")),
  place(["shopping"], "Best Buy", "bestbuy.com", "Electronics retailer.", ["Electronics"], at("us")),
  place(["shopping"], "Amazon UK", "amazon.co.uk", "General online store.", ["Marketplace", "Everything"], at("gb")),
  place(["shopping"], "Argos", "argos.co.uk", "Home goods and electronics.", ["Home", "Electronics"], at("gb")),
  place(["shopping"], "John Lewis", "johnlewis.com", "Department store.", ["Home", "Fashion"], at("gb")),
  place(["shopping"], "Currys", "currys.co.uk", "Electronics retailer.", ["Electronics"], at("gb")),
  place(["shopping"], "ASOS", "asos.com", "Online fashion store.", ["Fashion"], at("gb")),
  place(["shopping"], "Rakuten Ichiba", "rakuten.co.jp", "Japanese online marketplace.", ["Marketplace", "Everything"], at("jp")),
  place(["shopping"], "Amazon Japan", "amazon.co.jp", "General online store.", ["Marketplace", "Everything"], at("jp")),
  place(["shopping"], "Yahoo! Shopping", "shopping.yahoo.co.jp", "Japanese shopping mall site.", ["Marketplace"], at("jp")),
  place(["shopping"], "Mercari", "jp.mercari.com", "Second-hand marketplace.", ["Used goods", "Marketplace"], at("jp")),
  place(["shopping"], "Yodobashi", "yodobashi.com", "Electronics and general retailer.", ["Electronics"], at("jp")),
  place(["shopping"], "Noon", "noon.com", "Middle Eastern online marketplace.", ["Marketplace", "Electronics"], at("ae")),
  place(["shopping"], "Amazon UAE", "amazon.ae", "General online store.", ["Marketplace", "Everything"], at("ae")),
  place(["shopping"], "Sharaf DG", "uae.sharafdg.com", "Electronics retailer.", ["Electronics"], at("ae")),
  place(["shopping"], "Namshi", "namshi.com", "Online fashion store.", ["Fashion"], at("ae")),
  place(["shopping"], "Amazon Germany", "amazon.de", "General online store.", ["Marketplace", "Everything"], at("de")),
  place(["shopping"], "OTTO", "otto.de", "German online retailer.", ["Home", "Fashion"], at("de")),
  place(["shopping"], "Zalando", "zalando.de", "Online fashion store.", ["Fashion"], at("de")),
  place(["shopping"], "MediaMarkt", "mediamarkt.de", "Electronics retailer.", ["Electronics"], at("de")),

  // Coding
  place(["coding"], "Visual Studio Code", "code.visualstudio.com", "Popular code editor you install.", ["IDE", "Editor"], { ...free, downloads: "Files" }),
  place(["coding"], "VS Code for the Web", "vscode.dev", "A lightweight VS Code in your browser.", ["IDE", "Editor", "In browser"], free),
  place(["coding"], "GitHub Codespaces", "github.com/features/codespaces", "Cloud development environments.", ["IDE", "Cloud", "In browser"], mixed),
  place(["coding"], "Replit", "replit.com", "Write and run code online.", ["IDE", "Python", "In browser"], mixed),
  place(["coding"], "CodeSandbox", "codesandbox.io", "Online sandboxes for web projects.", ["IDE", "JavaScript", "In browser"], mixed),
  place(["coding"], "StackBlitz", "stackblitz.com", "Web projects that run in the browser.", ["IDE", "JavaScript", "In browser"], mixed),
  place(["coding"], "CodePen", "codepen.io", "Try HTML, CSS and JavaScript.", ["Editor", "JavaScript", "In browser"], mixed),
  place(["coding"], "Google Colab", "colab.research.google.com", "Python notebooks in the cloud.", ["Python", "Notebooks", "In browser"], mixed),
  place(["coding"], "JetBrains", "jetbrains.com", "IDEs for many programming languages.", ["IDE"], { ...mixed, downloads: "Files" }),
  place(["coding"], "Zed", "zed.dev", "A fast code editor you install.", ["Editor"], { ...mixed, downloads: "Files" }),
  place(["coding"], "GitHub", "github.com", "Host and explore code.", ["Code hosting", "Open source"], mixed),
  place(["coding", "learning"], "MDN Web Docs", "developer.mozilla.org", "Documentation for web technologies.", ["Documentation", "JavaScript", "In browser"], free),
  place(["coding"], "Stack Overflow", "stackoverflow.com", "Programming questions and answers.", ["Q&A", "In browser"], free),

  // Privacy
  place(["privacy"], "Tor Project", "torproject.org", "A browser that routes traffic through the Tor network.", ["Anonymous browsing", "Browser", "Open source"], { ...free, downloads: "Files" }),
  place(["privacy"], "DuckDuckGo", "duckduckgo.com", "Search engine that limits tracking.", ["Private search", "Browser", "In browser"], free),
  place(["privacy"], "Startpage", "startpage.com", "Private search engine.", ["Private search", "In browser"], free),
  place(["privacy"], "Firefox", "mozilla.org/firefox", "Open-source web browser.", ["Browser", "Open source"], { ...free, downloads: "Files" }),
  place(["privacy"], "Brave", "brave.com", "Browser with tracker blocking built in.", ["Browser", "Ad blocking"], { ...free, downloads: "Files" }),
  place(["privacy"], "Signal", "signal.org", "Encrypted messaging and calls.", ["Private messaging", "Open source"], free),
  place(["privacy"], "Proton VPN", "protonvpn.com", "VPN with a free plan.", ["VPN"], mixed),
  place(["privacy"], "Mullvad VPN", "mullvad.net", "Subscription VPN.", ["VPN"], paid),
  place(["privacy"], "Proton Mail", "proton.me/mail", "Encrypted email.", ["Private email", "In browser"], mixed),
  place(["privacy"], "Privacy Badger", "privacybadger.org", "Browser extension that blocks trackers.", ["Tracker blocking"], free),
  place(["privacy"], "Have I Been Pwned", "haveibeenpwned.com", "Check whether your email appeared in a data breach.", ["Breach check", "In browser"], free),

  // Learning
  place(["learning"], "Khan Academy", "khanacademy.org", "Free lessons in school subjects.", ["Courses", "Maths", "Science", "In browser"], free),
  place(["learning", "coding"], "freeCodeCamp", "freecodecamp.org", "Free coding lessons and projects.", ["Courses", "Coding", "In browser"], free),
  place(["learning"], "Coursera", "coursera.org", "Courses from universities and companies.", ["Courses", "Certificates"], mixed),
  place(["learning"], "edX", "edx.org", "University courses online.", ["Courses", "Certificates"], mixed),
  place(["learning"], "Duolingo", "duolingo.com", "Practise languages in short lessons.", ["Languages", "In browser"], mixed),
  place(["learning"], "MIT OpenCourseWare", "ocw.mit.edu", "Free materials from MIT courses.", ["Courses", "University"], { ...free, downloads: "Files" }),
  place(["learning"], "W3Schools", "w3schools.com", "Beginner web tutorials.", ["Tutorials", "Coding", "In browser"], mixed),

  // Fun
  place(["fun"], "neal.fun", "neal.fun", "Playful interactive experiments.", ["Experiments", "In browser"], free),
  place(["fun"], "Google Arts & Culture", "artsandculture.google.com", "Museums and virtual tours.", ["Museums", "Virtual tours", "In browser"], free),
  place(["fun"], "NASA Eyes", "eyes.nasa.gov", "Explore space in 3D.", ["Space", "3D", "In browser"], free),
  place(["fun"], "GeoGuessr", "geoguessr.com", "Guess where in the world you are.", ["Geography game", "In browser"], mixed),
  place(["fun"], "WindowSwap", "window-swap.com", "Look out of windows around the world.", ["Virtual views", "In browser"], mixed),
  place(["fun"], "A Soft Murmur", "asoftmurmur.com", "Mix calming background sounds.", ["Ambient sounds", "In browser"], free),
  place(["fun"], "Little Alchemy 2", "littlealchemy2.com", "Combine elements to discover new ones.", ["Puzzle", "In browser"], free),
  place(["fun"], "The Useless Web", "theuselessweb.com", "Jump to a random odd website.", ["Random sites", "In browser"], free),
];

export const placesForActivity = (slug: ActivitySlug) =>
  PLACES.filter((p) => p.activities.includes(slug));

export const placesForCountry = (code: CountryCode) =>
  PLACES.filter((p) => p.countries?.includes(code));

/** Other places for the same activity that share the most offers. */
export function similarPlaces(target: Place, limit = 3) {
  const shared = (other: Place) =>
    other.offers.filter((o) => o !== "In browser" && target.offers.includes(o)).length;
  return PLACES.filter(
    (other) =>
      other.name !== target.name &&
      other.activities.some((a) => target.activities.includes(a)) &&
      shared(other) > 0
  )
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, limit);
}
