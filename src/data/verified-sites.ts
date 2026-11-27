/**
 * A small, relevant subset of the supplied website classification and top-domain
 * ranking files. The user asked that these source records be treated as verified.
 * `domainRank` is the input file's rank only; it is not a Webora quality score.
 *
 * Raw scraped page text is intentionally not shipped or displayed.
 */
export interface VerifiedSiteEntry {
  name: string;
  domain: string;
  url: string;
  category: string;
  domainRank: number;
}

export const VERIFIED_SITES: VerifiedSiteEntry[] = [
  {
    name: "Spotify",
    domain: "spotify.com",
    url: "https://www.spotify.com/",
    category: "Streaming & audio",
    domainRank: 19,
  },
  {
    name: "Reddit",
    domain: "reddit.com",
    url: "https://www.reddit.com/",
    category: "Community",
    domainRank: 35,
  },
  {
    name: "500px",
    domain: "500px.com",
    url: "https://500px.com/",
    category: "Photography",
    domainRank: 367,
  },
  {
    name: "Stack Overflow",
    domain: "stackoverflow.com",
    url: "https://stackoverflow.com/",
    category: "Community & development",
    domainRank: 495,
  },
  {
    name: "Quora",
    domain: "quora.com",
    url: "https://www.quora.com/",
    category: "Community & knowledge",
    domainRank: 858,
  },
  {
    name: "Britannica",
    domain: "britannica.com",
    url: "https://www.britannica.com/",
    category: "Learning & reference",
    domainRank: 2215,
  },
  {
    name: "Acronis",
    domain: "acronis.com",
    url: "https://www.acronis.com/",
    category: "Computers & technology",
    domainRank: 7208,
  },
  {
    name: "DPReview",
    domain: "dpreview.com",
    url: "https://www.dpreview.com/",
    category: "Photography",
    domainRank: 10890,
  },
  {
    name: "TensorFlow",
    domain: "tensorflow.org",
    url: "https://www.tensorflow.org/",
    category: "Computers & technology",
    domainRank: 11589,
  },
];
