import { useState, useEffect } from 'react'

const DEFAULTS = {
  heroLayout: 'default',
  heroHeadline: 'Websites that burn slow.',
  fontPair: 'space-grotesk',
}

const FONT_PAIRS = {
  'space-grotesk':  { display: "'Space Grotesk', sans-serif",              body: "'Space Grotesk', sans-serif" },
  'fraunces-inter': { display: "'Fraunces', 'Space Grotesk', serif",        body: "'Inter', sans-serif" },
  'ibm-plex':       { display: "'IBM Plex Sans', sans-serif",               body: "'IBM Plex Sans', sans-serif" },
  'editorial':      { display: "'Instrument Serif', Georgia, serif",        body: "'Space Grotesk', sans-serif" },
}

export function useTweaks() {
  const [tweaks, setTweaks] = useState(DEFAULTS)
  const [editMode, setEditMode] = useState(false)

  useEffect(() => {
    const onMsg = (e) => {
      if (!e.data) return
      if (e.data.type === '__activate_edit_mode') setEditMode(true)
      if (e.data.type === '__deactivate_edit_mode') setEditMode(false)
    }
    window.addEventListener('message', onMsg)
    window.parent.postMessage({ type: '__edit_mode_available' }, '*')
    return () => window.removeEventListener('message', onMsg)
  }, [])

  useEffect(() => {
    const f = FONT_PAIRS[tweaks.fontPair] || FONT_PAIRS['space-grotesk']
    document.documentElement.style.setProperty('--font-display', f.display)
    document.documentElement.style.setProperty('--font-body', f.body)
  }, [tweaks.fontPair])

  const update = (key, val) => {
    setTweaks(prev => {
      const next = { ...prev, [key]: val }
      window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { [key]: val } }, '*')
      return next
    })
  }

  return { tweaks, update, editMode }
}
