/**
 * Backwards-compatible entrypoint delegating to scripts/data/sources/wikidata.mjs.
 *   npm run data:wikidata
 */
import { collectWikidata } from "./sources/wikidata.mjs";

const result = await collectWikidata({ fetchRemote: true });
console.log({ source: result.source, status: result.status, count: result.records.length, reason: result.reason });
