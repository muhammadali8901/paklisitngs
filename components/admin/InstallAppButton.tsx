'use client'

import { useEffect, useState } from 'react'

// "Install App" button for the admin panel only. It captures the
// beforeinstallprompt event, shows only when the app is installable, and
// hides itself once the app is already installed (standalone mode).
// The installed app opens directly at /admin (see manifest start_url).
export default function InstallAppButton() {
  const [deferredPrompt, setDeferredPrompt] = useState<any | null>(null)
  const [installed, setInstalled] = useState(false)

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true
    if (isStandalone) {
      setInstalled(true)
      return
    }

    // The prompt fires once and may already have fired before React
    // hydrated (common on slow mobile connections): the root layout
    // captures it early into window.__deferredInstallPrompt.
    const w = window as any
    if (w.__deferredInstallPrompt) {
      setDeferredPrompt(w.__deferredInstallPrompt)
    }
    const onBipReady = () => {
      if (w.__deferredInstallPrompt) setDeferredPrompt(w.__deferredInstallPrompt)
    }
    const onBeforeInstall = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as any)
    }
    const onInstalled = () => {
      setInstalled(true)
      setDeferredPrompt(null)
    }
    window.addEventListener('bip-ready', onBipReady)
    window.addEventListener('beforeinstallprompt', onBeforeInstall)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('bip-ready', onBipReady)
      window.removeEventListener('beforeinstallprompt', onBeforeInstall)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  if (installed || !deferredPrompt) return null

  const handleInstall = async () => {
    if (!deferredPrompt) return
    deferredPrompt.prompt()
    const choice = await deferredPrompt.userChoice
    if (choice?.outcome === 'accepted') {
      setDeferredPrompt(null)
    }
    ;(window as any).__deferredInstallPrompt = undefined
  }

  return (
    <button
      type="button"
      onClick={handleInstall}
      className="flex w-full items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-white bg-brand-700 hover:bg-brand-800 whitespace-nowrap cursor-pointer transition-colors"
    >
      Install App
    </button>
  )
}
