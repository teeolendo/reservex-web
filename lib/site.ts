// Absolute site URL, used only for metadata (canonical, OG, sitemap).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://reservexlabs.com').replace(/\/$/, '');

export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'info@reservexlabs.com';

// The two pages of the site.
export const TRADER_PATH = '/';
export const LABS_PATH = '/labs/';
