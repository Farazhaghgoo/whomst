import { ImageResponse } from 'next/og'
import { scoreFromCode } from '@/lib/quiz/from-code'

export const runtime = 'edge'

const SIZE = { width: 1200, height: 630 } as const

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

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: bgColor,
          color: '#1A1A1A',
          display: 'flex',
          padding: '0',
          fontFamily: 'system-ui, sans-serif',
          position: 'relative',
        }}
      >
        {/* Left rail — accent color block with emoji + rarity */}
        <div
          style={{
            width: '420px',
            height: '100%',
            background: accentColor,
            color: '#fff',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '48px',
            gap: '32px',
          }}
        >
          <div
            style={{
              fontSize: '220px',
              lineHeight: 1,
              filter: 'drop-shadow(0 4px 16px rgba(0,0,0,0.2))',
            }}
          >
            {emoji}
          </div>
          <div
            style={{
              fontSize: '24px',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              opacity: 0.85,
              fontWeight: 600,
            }}
          >
            {character.rarity}
          </div>
        </div>

        {/* Right side — name + tagline + chosen stat */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            padding: '64px 64px 56px 64px',
            gap: '24px',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              fontSize: '22px',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              opacity: 0.5,
              fontWeight: 500,
            }}
          >
            Whomst · I am
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div
              style={{
                fontSize: '76px',
                fontWeight: 700,
                lineHeight: 1.0,
                letterSpacing: '-0.025em',
                color: accentColor,
              }}
            >
              {character.name}
            </div>
            <div
              style={{
                fontSize: '32px',
                fontStyle: 'italic',
                opacity: 0.75,
                lineHeight: 1.25,
                maxWidth: '680px',
              }}
            >
              {character.tagline}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              borderLeft: `4px solid ${accentColor}`,
              paddingLeft: '20px',
            }}
          >
            <div
              style={{
                fontSize: '18px',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                opacity: 0.5,
                fontWeight: 500,
              }}
            >
              Toxic trait
            </div>
            <div
              style={{
                fontSize: '26px',
                lineHeight: 1.3,
                maxWidth: '640px',
                opacity: 0.85,
              }}
            >
              {character.toxicTrait}
            </div>
          </div>

          <div
            style={{
              fontSize: '20px',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              opacity: 0.4,
              fontWeight: 500,
            }}
          >
            whomst.app
          </div>
        </div>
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
