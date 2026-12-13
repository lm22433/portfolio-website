import { labelFromId } from "./catalog";
import type { Theme } from "./types";

/** True when every whitespace-separated query term is a substring of the label. */
export function matchesQuery(label: string, query: string): boolean {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const haystack = label.toLowerCase();
  return terms.every((term) => haystack.includes(term));
}

/** Filters themes by query; favourites first, each group in catalogue order. */
export function orderThemes(
  themes: readonly Theme[],
  favorites: readonly string[],
  query: string,
): Theme[] {
  const matched = themes.filter((t) => matchesQuery(labelFromId(t.id), query));
  const isFav = (t: Theme) => favorites.includes(t.id);
  return [...matched.filter(isFav), ...matched.filter((t) => !isFav(t))];
}
