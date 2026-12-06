import { ImageResponse } from 'next/og'
import { hero, site } from '@/content/site'
import { ogFonts } from '@/lib/og-fonts'
import { ogLogo } from '@/lib/og-logo'

export const alt = site.title
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const ink = '#111110'
const paper = '#F3F2EE'

export default async function OpengraphImage() {
  const logo = await ogLogo()
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        background: paper,
        backgroundImage: 'radial-gradient(#D3D0C8 1.5px, transparent 1.5px)',
        backgroundSize: '26px 26px',
        fontFamily: 'Geist',
        color: ink,
        padding: 72,
        position: 'relative',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: 720,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img */}
          <img src={logo.mark} alt="" width={66} height={60} />
          {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img */}
          <img src={logo.wordmark} alt="Present IQ" width={197} height={36} />
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontSize: 92,
            fontWeight: 600,
            lineHeight: 0.98,
            letterSpacing: '-0.05em',
          }}
        >
          <span>Roll call,</span>
          <span>without the</span>
          <span
            style={{
              color: '#8E8B83',
              textDecoration: 'line-through',
              textDecorationColor: '#C23B12',
            }}
          >
            roll call.
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            gap: 28,
            fontFamily: 'Geist Mono',
            fontSize: 19,
            color: '#3E3D3A',
          }}
        >
          <span style={{ whiteSpace: 'nowrap' }}>
            {hero.stats.map((s) => `${s.value} ${s.label}`).join(' · ')}
          </span>
        </div>
      </div>

      {/* Geo-fence */}
      <div
        style={{
          position: 'absolute',
          right: 72,
          top: 125,
          width: 380,
          height: 380,
          borderRadius: 999,
          border: `3px dashed ${ink}`,
          background: 'rgba(17,17,16,0.045)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: 156,
            height: 108,
            background: '#FBFAF7',
            border: `2px solid ${ink}`,
            borderRadius: 8,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span style={{ fontFamily: 'Geist Mono', fontSize: 16, color: '#5A5955' }}>ROOM</span>
          <span style={{ fontSize: 36, fontWeight: 600 }}>204</span>
        </div>
      </div>
    </div>,
    { ...size, fonts: await ogFonts() },
  )
}
