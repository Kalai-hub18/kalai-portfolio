/**
 * Static site helpers (Netlify / Vite preview).
 * Optional VITE_SITE_URL for absolute media URLs when needed.
 */
const siteBase = (import.meta.env.VITE_SITE_URL || '').replace(/\/$/, '');

/** Absolute URL for same-origin paths, or prefix with VITE_SITE_URL if set. */
export function mediaUrl(pathOrUrl) {
    if (!pathOrUrl) return null;
    if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
    const path = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
    return siteBase ? `${siteBase}${path}` : path;
}
