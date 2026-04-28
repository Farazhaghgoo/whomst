'use client'

import { useState } from 'react'

export function CopyCompareLink({ url }: { url: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = url
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex h-11 items-center rounded-full bg-ink px-7 text-sm font-medium text-parchment transition hover:bg-ink-100 active:scale-[0.98]"
    >
      {copied ? '✓ Copied' : 'Copy comparison link'}
    </button>
  )
}
