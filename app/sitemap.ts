import type { MetadataRoute } from 'next';
import { LABS_PATH, SITE_URL, TRADER_PATH } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE_URL}${TRADER_PATH}` }, { url: `${SITE_URL}${LABS_PATH}` }];
}
