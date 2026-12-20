import { MetadataRoute } from 'next'

export const revalidate = 604800

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // All bots allowed by owner order 2026-12-18.
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin',
          '/admin/*',
          '/api/*',
          '/login',
          '/login/*',
          '/register',
          '/register/*',
          '/dashboard',
          '/dashboard/*',
          '/business-dashboard',
          '/business-dashboard/*',
        ],
      },
    ],
    sitemap: 'https://www.paklistings.com/sitemap.xml',
  }
}
