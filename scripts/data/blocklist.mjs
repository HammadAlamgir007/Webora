/**
 * Websites that are never published, whatever a data source says.
 * Add a domain here when you find one that should not be listed.
 */
export const BLOCKED_DOMAINS = new Set([
  // Adult
  "adulttime.com", "bongacams.com", "dmm.co.jp", "dmm.com", "fleshlight.com",
  "hustlerhollywood.com", "kinkstore.com", "makelovenotporn.tv", "mgstage.com",
  "mydirtyhobby.com", "pinklabel.tv", "sexlikereal.com", "wifeysworld.com",
  // Piracy or disputed copyright
  "aldebaran.ru", "annas-archive.org", "chitanka.info", "fictionbook.ru", "flibusta.is",
  "lib.ru", "libgen.is", "monoskop.org", "myp2p.eu", "rusf.ru", "sci-hub.se",
  "ubu.com", "z-lib.org",
  // Drugs, gambling streams, extremism or conspiracy material
  "altcensored.com", "bitchute.com", "erowid.org", "ganjingworld.com",
  "infowarsstore.com", "justbob.de", "kick.com",
  // Closed or merged services
  "ampya.com", "caffeine.tv", "dplay.com", "eurosportplayer.com", "fab.com",
  "fandangonow.com", "filmstruck.com", "iflix.com", "lionsgateplus.com",
  "mildom.com", "modells.com", "mtviggy.com", "openbazaar.org", "primephonic.com",
  "rhapsody.com", "seeso.com", "smashcast.tv", "songza.com", "starplus.com", "voot.com",
  // An archived copy is not the website itself; nintendo.co.jp's entry has closed
  "nintendo.co.jp", "web.archive.org",
]);

/** Words in a name, description or domain that block a listing. */
export const BLOCKED_TEXT =
  /porn|erotic|\badult\b|\bsex\b|sex ?toy|bdsm|escort|casino|gambling|betting|pirat|torrent|warez|shadow library|cannabis|firearm|fraud|\bscam\b|discontinued|defunct/i;

/** On these hosts a deeper address is someone's page, not their own website. */
export const SHARED_HOSTS = new Set([
  "amazon.com", "apple.com", "blogspot.com", "facebook.com", "github.com",
  "google.com", "instagram.com", "medium.com", "t.me", "twitter.com", "vk.com",
  "wordpress.com", "x.com", "youtube.com",
]);
