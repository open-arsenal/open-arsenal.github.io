/**
 * src/utils/paths.ts
 * Centralized path normalization and asset management utilities.
 */

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/**
 * Normalizes an image path to ensure it correctly references the public/images/ directory.
 * Includes the BASE_URL for subdirectory hosting.
 */
export const getImagePath = (path: string): string => {
  if (!path) return '';
  
  // If the path already has the base, don't add it again
  if (base && path.startsWith(base)) return path;

  let cleanPath = path;
  if (!path.startsWith('/images/') && !path.startsWith('images/')) {
    cleanPath = path.startsWith('/') ? `/images${path}` : `/images/${path}`;
  } else if (path.startsWith('images/')) {
    cleanPath = `/${path}`;
  }

  return `${base}${cleanPath}`;
};

/**
 * General purpose asset path resolver for anything in the public directory.
 */
export const getAssetPath = (path: string): string => {
  if (!path) return '';
  if (base && path.startsWith(base)) return path;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
};
