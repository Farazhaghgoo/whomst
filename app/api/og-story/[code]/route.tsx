// Instagram Stories OG image — portrait 1080×1920, designed for mobile share sheets.
// Accessible at /api/og-story/[code] and linked from the "Save card" button.

import { ImageResponse } from 'next/og'
import { scoreFromCode } from '@/lib/quiz/from-code'

export const runtime = 'edge'

const SIZE = { width: 1080, height: 1920 } as const

export async function GET(
  _req: Request,
  ctx: { params: { code: string } },
): Promise<Response> {
  const { code } = ctx.params

  let character
  try {
    character = scoreFromCode(code).winner
  } catch {
    return new Response('Invalid share code', { status: 404 })
  }

  const { bgColor, accentColor, emoji } = character.ogImageStyle
  const rarityLabel = character.rarity.toUpperCase()

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: bgColor,
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        {/* Top accent bar */}
        <div style={{ height: '12px', background: accentColor, width: '100%' }} />

        {/* Top label */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            paddingTop: '72px',
            paddingBottom: '0px',
          }}
        >
          <div
            style={{
              fontSize: '28px',
              letterSpacing: '0.4em',
              textTransform: 'uppercase',
              color: accentColor,
              opacity: 0.7,
              fontWeight: 600,
            }}
          >
            WHOMST
          </div>
        </div>

        {/* Emoji hero */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flex: 1,
            paddingTop: '48px',
            paddingBottom: '48px',
          }}
        >
          <div
            style={{
              width: '480px',
              height: '480px',
              borderRadius: '240px',
              background: accentColor,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '280px',
              lineHeight: 1,
              boxShadow: `0 32px 96px ${accentColor}60`,
            }}
          >
            {emoji}
          </div>
        </div>

        {/* Rarity badge */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            paddingBottom: '40px',
          }}
        >
          <div
            style={{
              paddingLeft: '32px',
              paddingRight: '32px',
              paddingTop: '14px',
              paddingBottom: '14px',
              borderRadius: '100px',
              background: `${accentColor}22`,
              border: `2px solid ${accentColor}55`,
              fontSize: '26px',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: accentColor,
              fontWeight: 700,
            }}
          >
            {rarityLabel}
          </div>
        </div>

        {/* "You are" + name */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px',
            paddingLeft: '80px',
            paddingRight: '80px',
            paddingBottom: '64px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontSize: '24px',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: '#1A1A1A',
              opacity: 0.4,
              fontWeight: 500,
            }}
          >
            You are
          </div>
          <div
            style={{
              fontSize: '82px',
              fontWeight: 800,
              lineHeight: 1.0,
              letterSpacing: '-0.02em',
              color: accentColor,
              textAlign: 'center',
            }}
          >
            {character.name}
          </div>
          <div
            style={{
              fontSize: '36px',
              fontStyle: 'italic',
              opacity: 0.65,
              lineHeight: 1.3,
              color: '#1A1A1A',
              marginTop: '8px',
            }}
          >
            {character.tagline}
          </div>
        </div>

        {/* Toxic trait */}
        <div
          style={{
            marginLeft: '64px',
            marginRight: '64px',
            marginBottom: '80px',
            paddingLeft: '40px',
            paddingRight: '40px',
            paddingTop: '40px',
            paddingBottom: '40px',
            borderRadius: '32px',
            background: `${accentColor}18`,
            border: `2px solid ${accentColor}30`,
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <div
            style={{
              fontSize: '22px',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: accentColor,
              fontWeight: 600,
              opacity: 0.8,
            }}
          >
            Toxic trait
          </div>
          <div
            style={{
              fontSize: '32px',
              lineHeight: 1.4,
              color: '#1A1A1A',
              opacity: 0.8,
            }}
          >
            {character.toxicTrait}
          </div>
        </div>

        {/* Bottom CTA */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            paddingBottom: '72px',
          }}
        >
          <div
            style={{
              fontSize: '28px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#1A1A1A',
              opacity: 0.35,
              fontWeight: 500,
            }}
          >
            whomst.app — find out which one you are
          </div>
        </div>

        {/* Bottom accent bar */}
        <div style={{ height: '12px', background: accentColor, width: '100%' }} />
      </div>
    ),
    {
      ...SIZE,
      headers: {
        'Cache-Control': 'public, immutable, max-age=31536000',
      },
    },
  )
}
