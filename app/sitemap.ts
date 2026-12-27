import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'

// Served at /sitemap.xml: the public pages only. Add new public pages here.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }, { url: `${site.url}/privacy` }]
}
