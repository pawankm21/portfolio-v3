// Prefix for public assets when the site is served from a subpath
// (e.g. the GitHub Pages preview at pawankm21.github.io/portfolio-v3/).
// Empty for the custom domain at the root.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
export function asset(path: string): string {
  return path.startsWith('/') ? `${basePath}${path}` : path;
}
