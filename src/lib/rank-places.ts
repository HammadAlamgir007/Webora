import type { Place } from "@/data/places";
import type { Intent } from "./intent";

/**
 * Orders two places that match a search equally well.
 * Return a negative number to show `a` first, positive to show `b` first,
 * or 0 to keep the order they have in places.ts.
 */
export function comparePlaces(a: Place, b: Place, intent: Intent): number {
  // TODO(human): decide what should come first when two places match equally.
  return 0;
}
