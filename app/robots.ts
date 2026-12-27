import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'

// Served at /robots.txt. Everyone may crawl, AI crawlers included.
// /admin and /meet stay out of search through their own noindex tag, which crawlers must be able to open to see,
// so they are deliberately not blocked here.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${site.url}/sitemap.xml`,
  }
}
