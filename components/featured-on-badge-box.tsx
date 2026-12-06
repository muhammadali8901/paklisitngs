'use client'

import { useState } from 'react'
import { Copy, Check, Award } from 'lucide-react'

const SNIPPET = `<a href="https://www.paklistings.com" target="_blank" rel="noopener"><img src="https://www.paklistings.com/badges/featured.svg" alt="Featured on PakListings" width="200" height="48"></a>`

/**
 * "Featured on PakListings" link-back badge box. Shown on a business's
 * public detail page (next to "Own this business?") and in the owner's
 * dashboard, so any listed business can copy one snippet onto its own
 * website. The badge links back to the PakListings homepage, which grows
 * the site's linking root domains (and Moz DA) over time. Optional —
 * never a condition of listing.
 */
export default function FeaturedOnBadgeBox() {
  const [copied, setCopied] = useState(false)

  async function copySnippet() {
    try {
      await navigator.clipboard.writeText(SNIPPET)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = SNIPPET
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
      <div className="flex items-start gap-3">
        <Award className="w-6 h-6 text-brand-700 shrink-0" />
        <div className="space-y-1">
          <h2 className="font-bold text-slate-900 text-sm">Show your listing — get the Featured badge</h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            Add this badge to your own website to show visitors you are listed on PakListings. It links
            back to us and helps more customers find your listing.
          </p>
        </div>
      </div>
      <img src="/badges/featured.svg" alt="Featured on PakListings" width={200} height={48} className="rounded-lg" />
      <pre className="bg-slate-900 text-slate-100 text-[11px] leading-relaxed p-4 rounded-xl overflow-x-auto whitespace-pre-wrap break-all">{SNIPPET}</pre>
      <button
        type="button"
        onClick={copySnippet}
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-700 hover:bg-brand-800 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer"
      >
        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
        {copied ? 'Copied!' : 'Copy badge code'}
      </button>
    </section>
  )
}
