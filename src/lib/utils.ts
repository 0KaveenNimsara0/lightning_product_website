// Helper to resolve public assets correctly in both local dev, custom domain, and GitHub Pages subpaths
export const getAssetUrl = (path: string): string => {
  // If it's already an absolute URL or data URI, return as-is
  if (path.startsWith('http') || path.startsWith('data:')) {
    return path;
  }
  // Strip leading slash
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${import.meta.env.BASE_URL}${cleanPath}`;
};
