import { Helmet } from 'react-helmet-async'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { ROLES, TEAM } from './teamData'

const TITLE = 'Foundation & Team | Alkebuleum'
const DESC = 'The Alkebuleum Foundation: the governance structure and the team stewarding Alkebuleum, the infrastructure behind Alke Network.'

export default function Team() {
  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href="https://alkebuleum.org/team" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://alkebuleum.org/team" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESC} />
        <meta property="og:image" content="https://alkebuleum.org/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESC} />
        <meta name="twitter:image" content="https://alkebuleum.org/og-image.png" />
      </Helmet>

      <section className="hero" style={{ minHeight: '38vh', paddingBottom: 80 }}>
        <div className="hero-glow" />
        <Navbar />
        <div className="hero-inner" style={{ paddingTop: 60 }}>
          <span className="eyebrow" style={{ color: 'var(--accent)', marginBottom: 20, display: 'block' }}>— The Foundation</span>
          <h1 className="hero-title" style={{ fontSize: 'clamp(36px,5vw,64px)' }}>Leadership &amp; structure</h1>
          <p className="hero-sub" style={{ maxWidth: 600 }}>
            The Alkebuleum Foundation operates under a governance structure designed for institutional accountability, and is run by a team committed to the long-term stewardship of Alkebuleum, the infrastructure behind Alke Network.
          </p>
        </div>
      </section>

      {/* Governance roles */}
      <section className="sec sec-white">
        <div className="wrap" style={{ maxWidth: 1100 }}>
          <span className="eyebrow">— Governance</span>
          <h2 style={{ marginTop: 16, marginBottom: 36, fontFamily: "'Space Grotesk',sans-serif", fontWeight: 500, fontSize: 'clamp(28px,3vw,42px)', letterSpacing: '-.02em' }}>How the Foundation is governed</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            {ROLES.map(r => (
              <div key={r.title} style={{ background: '#f6f4f1', borderRadius: 18, padding: 28, border: '1px solid rgba(0,0,0,.06)' }}>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, letterSpacing: '.14em', color: 'var(--purple-deep)', textTransform: 'uppercase', marginBottom: 12 }}>{r.num}</div>
                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 600, fontSize: 20, color: '#0a0a0c', marginBottom: 10 }}>{r.title}</div>
                <p style={{ color: 'var(--ink-mute)', fontSize: 14.5, lineHeight: 1.65 }}>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The team */}
      <section className="sec" style={{ background: '#f6f4f1' }}>
        <div className="wrap" style={{ maxWidth: 1100 }}>
          <span className="eyebrow">— The team</span>
          <h2 style={{ marginTop: 16, marginBottom: 12, fontFamily: "'Space Grotesk',sans-serif", fontWeight: 500, fontSize: 'clamp(28px,3vw,42px)', letterSpacing: '-.02em' }}>The people behind the Foundation</h2>
          {TEAM.map(g => (
            <div key={g.label} style={{ marginTop: 40 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, letterSpacing: '.14em', color: 'var(--purple-deep)', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{g.label}</span>
                <span style={{ flex: 1, height: 1, background: 'rgba(0,0,0,.1)' }} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 20 }}>
                {g.members.map(m => (
                  <div key={m.name} style={{ background: '#fff', borderRadius: 18, overflow: 'hidden', border: '1px solid rgba(0,0,0,.06)' }}>
                    <div style={{ aspectRatio: '1 / 1', background: '#e9e6e1', overflow: 'hidden' }}>
                      <img src={m.photo} alt={m.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                    </div>
                    <div style={{ padding: '16px 18px 18px' }}>
                      <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 600, fontSize: 16.5, color: '#0a0a0c' }}>{m.name}</div>
                      <div style={{ fontSize: 13.5, color: 'var(--ink-mute)', marginTop: 4 }}>{m.role}</div>
                      {m.links.length > 0 && (
                        <div style={{ marginTop: 10, display: 'flex', gap: 12 }}>
                          {m.links.map(l => (
                            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" style={{ fontSize: 13, fontWeight: 600, color: 'var(--purple-deep)', textDecoration: 'none' }}>{l.label} ↗</a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <p style={{ marginTop: 40, fontSize: 14, color: 'var(--ink-mute)' }}>
            Contact the Foundation: <a href="mailto:info@alkebuleum.org" style={{ color: 'var(--purple-deep)' }}>info@alkebuleum.org</a>
          </p>
        </div>
      </section>

      <Footer />
    </>
  )
}
