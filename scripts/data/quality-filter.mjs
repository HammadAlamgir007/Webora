/** A category the site lacks has to earn its place with very popular sites. */
const NEW_CATEGORY_LIMIT = 10_000;

/**
 * Decides which websites go into the human review queue.
 * Adult sites and invalid domains are already removed before this runs.
 *
 * @param {object} record
 * @param {string} record.domain           e.g. "khanacademy.org"
 * @param {string} record.category         Webora slug, "new:..." if the site lacks it
 * @param {number|null} record.rank        1 is the most linked; null if not in the list
 * @param {number|null} record.linkingDomains  how many other domains link to it
 * @param {boolean} record.deepLink        the dataset only had an inner page URL
 * @returns {{ keep: boolean, reason: string }}
 */
export function isCandidate({ category, rank }) {
  // No rank means we have no sign the site is still in use.
  if (rank === null) return { keep: false, reason: "not in ranking" };

  // Every ranked site fits the queue here; reviewers start with the most popular.
  if (!category.startsWith("new:")) {
    return { keep: true, reason: "ranked, existing category" };
  }

  return rank <= NEW_CATEGORY_LIMIT
    ? { keep: true, reason: "very popular, new category" }
    : { keep: false, reason: "new category, not popular enough" };
}
