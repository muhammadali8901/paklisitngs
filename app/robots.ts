import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // Aggressive scrapers only (Nov 2026 CDN burn: top paths
        // were bot-hit 404s + /blog pagination). These agents obey
        // robots.txt. AI agents are ALLOWED by owner order
        // (2026-12-06, agentic browsing): GPTBot, ChatGPT-User,
        // OAI-SearchBot, ClaudeBot, Claude-Web, anthropic-ai,
        // Google-Extended, CCBot, PerplexityBot, Applebot, cohere-ai,
        // Meta-ExternalAgent and meta-webindexer are NOT listed here,
        // so they fall under the '*' rule below. Googlebot/Bingbot
        // stay allowed (ranking traffic); facebookexternalhit stays
        // allowed (link previews).
        userAgent: ['Bytespider', 'Amazonbot', 'ExaSearchBot'],
        disallow: '/',
      },
      {
        // SEO bots — blocked for now. Owner intends to allow
        // AhrefsBot + SemrushBot later ("phir baad mei", 2026-12-06);
        // flip this rule then (move them out of this block / delete
        // it) — do NOT allow them before he says so again.
        userAgent: ['AhrefsBot', 'SemrushBot'],
        disallow: '/',
      },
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
