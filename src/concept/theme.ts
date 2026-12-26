export type Theme = "academic" | "technology";
export const THEME_KEY = "superone-appearance";
export function resolveTheme(
  query: string | null,
  saved: string | null,
): Theme {
  if (query === "academic" || query === "technology") return query;
  return saved === "technology" ? "technology" : "academic";
}
