'use client'

import { useState } from 'react'

type Props = {
  url: string
  characterName: string
  toxicTrait: string
  accentColor: string
}

function lowerFirst(s: string): string {
  return s.charAt(0).toLowerCase() + s.slice(1)
}

export function ShareButtons({ url, characterName, toxicTrait, accentColor }: Props) {
  const [copied, setCopied] = useState(false)

  // First-person, lowercase voice — reads like a real text, not a quiz promo.
  const shareText = `apparently i'm "${characterName}" — ${lowerFirst(toxicTrait)}. find out which one you are:`
  const xText = `i got "${characterName}" on whomst and honestly it's too accurate`
  const xUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(xText)}&url=${encodeURIComponent(url)}`

  async function copy() {
    const full = `${shareText} ${url}`
    try {
      await navigator.clipboard.writeText(full)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = full
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  async function nativeShare() {
    if (typeof navigator !== 'undefined' && 'share' in navigator) {
      try {
        await navigator.share({ title: 'Whomst', text: shareText, url })
      } catch {
        /* cancelled */
      }
    } else {
      void copy()
    }
  }

  const primaryStyle = { backgroundColor: accentColor, color: '#fff' }
  const outlineStyle = { borderColor: `${accentColor}66`, color: accentColor }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={copy}
          className="inline-flex h-12 items-center justify-center rounded-full px-7 text-base font-medium transition active:scale-[0.98] hover:opacity-90"
          style={primaryStyle}
        >
          {copied ? '✓ Copied' : 'Copy link'}
        </button>
        <button
          type="button"
          onClick={nativeShare}
          className="inline-flex h-12 items-center justify-center rounded-full border-2 bg-transparent px-6 text-base font-medium transition active:scale-[0.98] hover:bg-parchment-100"
          style={outlineStyle}
        >
          Share
        </button>
        <a
          href={xUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex h-12 items-center justify-center rounded-full border-2 bg-transparent px-6 text-base font-medium transition active:scale-[0.98] hover:bg-parchment-100"
          style={outlineStyle}
        >
          Post on X
        </a>
      </div>
      <p className="text-xs text-ink-50 leading-relaxed max-w-sm">
        &ldquo;{shareText}&rdquo;
      </p>
    </div>
  )
}
