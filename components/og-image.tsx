import { siteConfig } from '@/lib/site'

export const ogSize = { width: 1200, height: 630 }
export const ogAlt = 'loompack — Turn your codebase into LLM-ready context. One command.'

const paper = '#faf8f5'
const ink = '#1c1917'
const stone = '#57534e'
const hairline = '#e5e0d8'
const teal = '#0f766e'
const slate = '#14171a'

export function OgImageContent() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: paper,
        color: ink,
        padding: '64px 72px',
        fontFamily: 'Geist, sans-serif',
        position: 'relative',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
        }}
      >
        <div style={{ width: 1, height: '100%', background: hairline, marginLeft: 150 }} />
        <div style={{ width: 1, height: '100%', background: hairline, marginLeft: 149 }} />
        <div style={{ width: 1, height: '100%', background: hairline, marginLeft: 149 }} />
        <div style={{ width: 1, height: '100%', background: hairline, marginLeft: 149 }} />
        <div style={{ width: 1, height: '100%', background: hairline, marginLeft: 149 }} />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              border: `2.5px solid ${ink}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 18,
            }}
          >
            <div
              style={{
                width: 13,
                height: 13,
                background: teal,
                transform: 'rotate(45deg)',
              }}
            />
          </div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 600,
              letterSpacing: -0.5,
              fontFamily: 'Geist Mono, monospace',
            }}
          >
            loompack
          </div>
        </div>
        <div
          style={{
            fontSize: 22,
            color: stone,
            fontFamily: 'Geist Mono, monospace',
          }}
        >
          {`v${siteConfig.version} / MIT / Local-first CLI`}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            fontSize: 74,
            fontWeight: 600,
            lineHeight: 1.06,
            letterSpacing: -2.5,
            whiteSpace: 'nowrap',
          }}
        >
          Turn your codebase into
        </div>
        <div
          style={{
            fontSize: 74,
            fontWeight: 600,
            lineHeight: 1.06,
            letterSpacing: -2.5,
            whiteSpace: 'nowrap',
          }}
        >
          LLM-ready context.
        </div>
        <div
          style={{
            fontSize: 74,
            fontWeight: 600,
            lineHeight: 1.06,
            letterSpacing: -2.5,
            color: teal,
            marginTop: 6,
            whiteSpace: 'nowrap',
          }}
        >
          One command.
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            border: '1px solid #272d33',
            borderRadius: 14,
            background: slate,
            padding: '18px 24px',
            fontSize: 25,
            fontFamily: 'Geist Mono, monospace',
            color: '#e9edf0',
          }}
        >
          <span style={{ color: '#85909a', marginRight: 14 }}>$</span>
          npm install -g{' '}
          <span style={{ color: '#5eead4' }}>{siteConfig.packageName}</span>
        </div>
        <div
          style={{
            fontSize: 24,
            color: stone,
            fontFamily: 'Geist Mono, monospace',
          }}
        >
          context.md
        </div>
      </div>
    </div>
  )
}
