'use client'

import { useState } from 'react'
import { cn } from '@/lib/cn'

type Props = {
  photoUrl?: string | undefined
  illustrationUrl: string
  alt: string
  bgColor: string
  className?: string
}

// Renders the AI-generated portrait if it exists in /public, falling back to
// the generated SVG illustration on 404. Client component because we need
// onError to detect missing images at runtime — the schema allows photoUrl to
// be set even when the file isn't present yet, so users can drop portraits
// in incrementally without breaking the page.
export function CharacterPortrait({
  photoUrl,
  illustrationUrl,
  alt,
  bgColor,
  className,
}: Props) {
  const [photoFailed, setPhotoFailed] = useState(false)
  const showPhoto = photoUrl && !photoFailed
  const src = showPhoto ? photoUrl : illustrationUrl

  return (
    <div
      className={cn('relative overflow-hidden rounded-3xl shadow-lg', className)}
      style={{ backgroundColor: bgColor }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={src}
        src={src}
        alt={alt}
        onError={() => {
          if (showPhoto) setPhotoFailed(true)
        }}
        className="absolute inset-0 size-full object-cover"
      />
    </div>
  )
}
