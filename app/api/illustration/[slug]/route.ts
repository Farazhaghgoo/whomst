import { getCharacter } from '@/content'

export const runtime = 'edge'

// Placeholder character art: an SVG built from the character's ogImageStyle.
// Cheap, deterministic, no asset pipeline. Real art swaps in by changing
// `illustrationUrl` on the character to a real image URL.
export async function GET(
  _req: Request,
  ctx: { params: { slug: string } },
): Promise<Response> {
  const character = getCharacter(ctx.params.slug)
  if (!character) {
    return new Response('Not found', { status: 404 })
  }

  const { bgColor, accentColor, emoji } = character.ogImageStyle
  const escapedEmoji = escapeForSvg(emoji)

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
  <defs>
    <radialGradient id="g" cx="50%" cy="40%" r="65%">
      <stop offset="0%" stop-color="${accentColor}" stop-opacity="0.35"/>
      <stop offset="60%" stop-color="${bgColor}" stop-opacity="1"/>
      <stop offset="100%" stop-color="${bgColor}" stop-opacity="1"/>
    </radialGradient>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="${seedFromSlug(character.slug)}"/>
      <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0"/>
    </filter>
  </defs>
  <rect width="600" height="600" fill="url(#g)"/>
  <circle cx="300" cy="270" r="170" fill="${accentColor}" fill-opacity="0.12"/>
  <circle cx="300" cy="270" r="110" fill="${accentColor}" fill-opacity="0.18"/>
  <text x="300" y="320" font-size="160" text-anchor="middle" font-family="system-ui, sans-serif">${escapedEmoji}</text>
  <rect x="60" y="490" width="480" height="2" fill="${accentColor}" fill-opacity="0.4"/>
  <text x="300" y="540" font-size="22" text-anchor="middle" font-family="system-ui, sans-serif" fill="#1A1A1A" fill-opacity="0.6" letter-spacing="2">WHOMST</text>
  <rect width="600" height="600" fill="#1A1A1A" filter="url(#grain)"/>
</svg>`

  return new Response(svg, {
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
    },
  })
}

function escapeForSvg(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function seedFromSlug(slug: string): number {
  let h = 0
  for (let i = 0; i < slug.length; i += 1) {
    h = (h * 31 + slug.charCodeAt(i)) | 0
  }
  return Math.abs(h % 100)
}
