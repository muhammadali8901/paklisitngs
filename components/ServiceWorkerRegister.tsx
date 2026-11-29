'use client'

import { useEffect } from 'react'

// Registers the service worker so the admin app is installable as a PWA.
// Best-effort: a failed registration must never break the page.
export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // ignore — PWA installability is optional
    })
  }, [])

  return null
}
