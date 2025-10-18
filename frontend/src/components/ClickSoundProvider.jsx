import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

/**
 * Web-Audio based click sound with a global enable/disable toggle.
 * - Saves preference to localStorage ("ironbank_sfx" = "on" | "off")
 * - play() respects the enabled flag
 * - Plays only a short slice (CLICK_DURATION) so it never drones
 */
const ClickSoundContext = createContext({
  play: () => {},
  enabled: true,
  toggle: () => {},
  setEnabled: (_b) => {},
})

export function ClickSoundProvider({ children }) {
  const [enabled, setEnabled] = useState(true)

  // load + persist preference
  useEffect(() => {
    const saved = localStorage.getItem('ironbank_sfx')
    if (saved === 'off') setEnabled(false)
  }, [])
  useEffect(() => {
    localStorage.setItem('ironbank_sfx', enabled ? 'on' : 'off')
  }, [enabled])

  const value = useMemo(() => {
    const FILE_URL = '/audio/anvil-hit.mp3'
    const CLICK_DURATION = 0.33
    const FADE = 0.02

    let audioCtx = null
    let audioBuffer = null
    let loading = null

    async function ensureBuffer() {
      if (audioBuffer) return audioBuffer
      if (!loading) {
        loading = (async () => {
          audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)()
          const res = await fetch(FILE_URL, { cache: 'force-cache' })
          const arrayBuf = await res.arrayBuffer()
          audioBuffer = await audioCtx.decodeAudioData(arrayBuf)
          return audioBuffer
        })()
      }
      return loading
    }

    async function play() {
      if (!enabled) return
      try {
        const buf = await ensureBuffer()
        if (!buf) return
        if (audioCtx.state === 'suspended') {
          await audioCtx.resume().catch(() => {})
        }
        const source = audioCtx.createBufferSource()
        source.buffer = buf
        const gain = audioCtx.createGain()
        gain.gain.value = 0.9
        source.connect(gain)
        gain.connect(audioCtx.destination)

        const now = audioCtx.currentTime
        gain.gain.setValueAtTime(0.0, now)
        gain.gain.linearRampToValueAtTime(0.9, now + FADE)
        gain.gain.setValueAtTime(0.9, now + Math.max(CLICK_DURATION - FADE, FADE))
        gain.gain.linearRampToValueAtTime(0.0, now + CLICK_DURATION)

        source.start(now, 0, CLICK_DURATION)
        source.stop(now + CLICK_DURATION + 0.01)
        source.onended = () => {
          try { source.disconnect(); gain.disconnect() } catch {}
        }
      } catch {
        // HTMLAudio fallback + cut short
        const a = new Audio(FILE_URL)
        a.currentTime = 0
        a.volume = 0.9
        a.play().then(() => {
          setTimeout(() => { try { a.pause(); a.currentTime = 0 } catch {} }, 330)
        }).catch(() => {})
      }
    }

    return {
      play,
      enabled,
      toggle: () => setEnabled((e) => !e),
      setEnabled,
    }
  }, [enabled])

  return (
    <ClickSoundContext.Provider value={value}>
      {children}
    </ClickSoundContext.Provider>
  )
}

export function useClickSound() {
  return useContext(ClickSoundContext)
}
