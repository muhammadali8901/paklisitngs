'use client'

import { useEffect, useRef } from 'react'
import { COOKIE_PREFS_KEY } from './cookie-consent-banner'

// Microsoft Clarity — project ID zno2lmhzde, supplied by the user
// 2026-12-04 for paklistings.com. Same consent gate as Google Analytics
// (analytics-consent.tsx): Clarity loads ONLY after the visitor accepts
// analytics in the cookie banner — never on a first visit before consent,
// and never when the visitor chose 'Essential Only'. The banner dispatches
// 'paklistings:consent-changed' on every save (see cookie-consent-banner.tsx),
// so granting or revoking consent takes effect without a reload.
// The tag below reproduces Microsoft's snippet: the clarity() queue
// bootstrap, then the async loader for https://www.clarity.ms/tag/<id>,
// inserted before the first script tag.
const CLARITY_PROJECT_ID = 'zno2lmhzde'

function analyticsGranted(): boolean {
  try {
    const raw = localStorage.getItem(COOKIE_PREFS_KEY)
    if (!raw) return false
    return (JSON.parse(raw) as { analytics?: boolean }).analytics === true
  } catch {
    return false
  }
}

export default function ClarityConsent() {
  const loaded = useRef(false)

  useEffect(() => {
    const apply = () => {
      if (analyticsGranted()) {
        if (loaded.current) return
        // Bootstrap first (runs synchronously, as in Microsoft's snippet),
        // so clarity() calls queue until the loader executes.
        const bootstrap = document.createElement('script')
        bootstrap.setAttribute('data-paklistings-clarity', 'true')
        bootstrap.text = `window.clarity = window.clarity || function(){(window.clarity.q = window.clarity.q || []).push(arguments)};`
        document.head.appendChild(bootstrap)
        const loader = document.createElement('script')
        loader.async = true
        loader.src = `https://www.clarity.ms/tag/${CLARITY_PROJECT_ID}`
        loader.setAttribute('data-paklistings-clarity', 'true')
        const firstScript = document.getElementsByTagName('script')[0]
        if (firstScript && firstScript.parentNode) {
          firstScript.parentNode.insertBefore(loader, firstScript)
        } else {
          document.head.appendChild(loader)
        }
        loaded.current = true
      } else {
        // Revoked or never granted: drop the tags if they were loaded
        // during this page view.
        if (loaded.current) {
          document
            .querySelectorAll('script[data-paklistings-clarity]')
            .forEach((node) => node.remove())
          loaded.current = false
        }
      }
    }

    apply()
    window.addEventListener('paklistings:consent-changed', apply)
    window.addEventListener('storage', apply)
    return () => {
      window.removeEventListener('paklistings:consent-changed', apply)
      window.removeEventListener('storage', apply)
    }
  }, [])

  return null
}
