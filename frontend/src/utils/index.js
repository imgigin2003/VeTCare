/**
 * Builds an in-app route URL from a page name.
 * Supports an optional query string, e.g. createPageUrl("ProductDetail?id=42").
 * Mirrors the helper base44 injected, so existing call sites keep working.
 */
export function createPageUrl(page) {
  if (!page) return "/";
  return `/${page}`;
}
