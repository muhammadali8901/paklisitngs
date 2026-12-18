import { NextResponse } from 'next/server'

// Cloudflare Workers has no filesystem, so the ads.txt content lives
// inline here instead of being read from public/ads.txt at runtime.
// public/ads.txt is currently empty; when AdSense is approved, paste
// the publisher line into ADS_TXT_CONTENT (and public/ads.txt) alike.
const ADS_TXT_CONTENT = ''

export const dynamic = 'force-static'
export const revalidate = 604800

export async function GET() {
  return new NextResponse(ADS_TXT_CONTENT, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
    },
  })
}
