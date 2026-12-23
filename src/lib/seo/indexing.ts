/**
 * Every location page on the site is indexable.
 *
 * The site covers Kolkata and the rest of West Bengal only, and each page
 * carries its own written content (a profile per city and town, an entry per
 * neighbourhood and district, Kolkata-specific copy for each service), so
 * there is no thin or location-swapped tier to hold back. The only pages
 * kept out of the index are the ones with nothing on them yet.
 */

/** A room gallery with no photographs yet is an empty page. */
export function isGalleryCategoryIndexable(imageCount: number): boolean {
  return imageCount > 0;
}

/** A hub that lists nothing is an empty page. */
export function isHubIndexable(itemCount: number): boolean {
  return itemCount > 0;
}
