import { useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { ROLES, TEAM } from './teamData'
import { MANDATE, PRINCIPLES, FOCUS, TIERS, GOVERNANCE, PROGRAMS } from './foundationData'

const TITLE = 'The Alkebuleum Foundation | Mandate, Council & Team'
const DESC = 'The Alkebuleum Foundation stewards Alkebuleum, the infrastructure behind Alke Network: its mandate, focus areas, PORA governance, programs, the Council and the team.'

const H2 = { marginTop: 16, marginBottom: 16, fontFamily: "'Space Grotesk',sans-serif", fontWeight: 500, fontSize: 'clamp(28px,3vw,42px)', letterSpacing: '-.02em' } as const
const MONO = { fontFamily: "'JetBrains Mono',monospace", fontSize: 11, letterSpacing: '.14em', color: 'var(--purple-deep)', textTransform: 'uppercase' } as const
const CARD = { background: '#f6f4f1', borderRadius: 18, padding: 28, border: '1px solid rgba(0,0,0,.06)' } as const
const CARD_TITLE = { fontFamily: "'Space Grotesk',sans-serif", fontWeight: 600, fontSize: 19, color: '#0a0a0c', marginBottom: 10 } as const
const TEXT = { color: 'var(--ink-mute)', fontSize: 14.5, lineHeight: 1.65 } as const

function Section({ id, eyebrow, title, lead, bg = '#fff', children }: { id: string, eyebrow: string, title: string, lead?: string, bg?: string, children: ReactNode }) {
  return (
    <section className="sec" id={id} style={{ background: bg }}>
      <div className="wrap" style={{ maxWidth: 1100 }}>
        <span className="eyebrow">— {eyebrow}</span>
        <h2 style={H2}>{title}</h2>
        {lead && <p style={{ ...TEXT, fontSize: 16, maxWidth: 720, marginBottom: 36 }}>{lead}</p>}
        {children}
      </div>
    </section>
  )
}

export default function Foundation() {
  // /foundation#team (the home page's photos) or #council: go to that section.
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 60)
    return () => clearTimeout(t)
  }, [hash])
  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESC} />
        <link rel="canonical" href="https://alkebuleum.org/foundation" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://alkebuleum.org/foundation" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESC} />
        <meta property="og:image" content="https://alkebuleum.org/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESC} />
        <meta name="twitter:image" content="https://alkebuleum.org/og-image.png" />
      </Helmet>

      <section className="hero" style={{ minHeight: '42vh', paddingBottom: 80 }}>
        <div className="hero-glow" />
        <Navbar />
        <div className="hero-inner" style={{ paddingTop: 60 }}>
          <span className="eyebrow" style={{ color: 'var(--accent)', marginBottom: 20, display: 'block' }}>— The Foundation</span>
          <h1 className="hero-title" style={{ fontSize: 'clamp(36px,5vw,64px)' }}>The Alkebuleum Foundation</h1>
          <p className="hero-sub" style={{ maxWidth: 620 }}>
            The institutional steward of Alkebuleum, the infrastructure behind Alke Network — working with the Alkebuleum Council on governance, technical integrity and institutional coordination.
          </p>
        </div>
      </section>

      {/* 1. Mandate */}
      <Section id="mandate" eyebrow="Mandate" title={MANDATE.title} lead={MANDATE.lead}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32, marginBottom: 36 }}>
          {MANDATE.body.map(p => <p key={p} style={{ ...TEXT, fontSize: 15.5 }}>{p}</p>)}
        </div>
        <blockquote style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(20px,2.2vw,28px)', fontWeight: 500, letterSpacing: '-.01em', color: '#0a0a0c', borderLeft: '3px solid var(--purple-deep)', padding: '4px 0 4px 20px', margin: '0 0 40px' }}>
          {MANDATE.quote}
        </blockquote>
        <div style={{ ...MONO, marginBottom: 16 }}>Sovereignty you can verify</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
          {PRINCIPLES.map(p => (
            <div key={p.title} style={CARD}>
              <div style={{ ...MONO, marginBottom: 12 }}>{p.num}</div>
              <div style={CARD_TITLE}>{p.title}</div>
              <p style={TEXT}>{p.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 2. The Foundation and the Council */}
      <section className="sec" id="council" style={{ background: '#0a0a0c' }}>
        <div className="wrap" style={{ maxWidth: 1100 }}>
          <span className="eyebrow" style={{ color: 'var(--accent)' }}>— The Foundation &amp; the Council</span>
          <h2 style={{ ...H2, color: '#fff' }}>Working together with the Alkebuleum Council.</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32, alignItems: 'start' }}>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 16, lineHeight: 1.7 }}>
              The Alkebuleum Council is part of the Foundation's family: reputable institutions — banks, universities, ministries, regulators and diaspora bodies — that validate the network under PORA and advise on its direction. The Foundation team works with the Council every day: accrediting its validators, publishing governance policy, and coordinating deployments with its members.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <a className="btn btn-violet" href="https://council.alkebuleum.org" target="_blank" rel="noopener noreferrer" style={{ alignSelf: 'flex-start' }}>Visit the Alkebuleum Council →</a>
              <a className="btn btn-ghost-light" href="https://council.alkebuleum.org/council-apply.html" target="_blank" rel="noopener noreferrer" style={{ alignSelf: 'flex-start' }}>Apply to join the Council</a>
            </div>
          </div>
        </div>
      </section>

      {/* AlkeLedger: the Foundation sets up organizations' own ledgers */}
      <Section id="ledgers" eyebrow="AlkeLedger" title="Your own ledger, anchored to Alke Network."
        lead="The Foundation helps organizations set up their own AlkeLedger: a custom, sovereign ledger that runs inside the organization and anchors proofs of its records to the Alke Network mainnet, which is moving to post-quantum security.">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20, marginBottom: 28 }}>
          {[
            ['Design', 'What your ledger records, who writes to it, who reads it, and what is proven publicly.'],
            ['Set up & run', 'A ledger built around how your organization works, under your control, private data kept inside.'],
            ['Anchor', 'Proofs of your records written to Alke Network, verifiable by anyone, built to last.'],
          ].map(([t, d], i) => (
            <div key={t} style={CARD}>
              <div style={{ ...MONO, marginBottom: 12 }}>{String(i + 1).padStart(2, '0')}</div>
              <div style={CARD_TITLE}>{t}</div>
              <p style={TEXT}>{d}</p>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <a className="btn btn-violet" href="mailto:info@alkebuleum.org?subject=AlkeLedger%20setup">Set up your ledger →</a>
          <a className="btn btn-outline" href="/alkeledger" style={{ color: '#0a0a0c', borderColor: 'rgba(0,0,0,.2)' }}>About AlkeLedger</a>
        </div>
      </Section>

      {/* 3. Focus areas */}
      <Section id="focus" eyebrow="Focus areas" title="Focus areas." bg="#f6f4f1"
        lead="The Foundation supports infrastructure across six institutional domains. Each is delivered through ecosystem applications operating on the Alkebuleum network.">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
          {FOCUS.map((f, i) => (
            <div key={f.title} style={{ ...CARD, background: '#fff' }}>
              <div style={{ ...MONO, marginBottom: 12 }}>{String(i + 1).padStart(2, '0')} / 06</div>
              <div style={CARD_TITLE}>{f.title}</div>
              <p style={{ ...TEXT, marginBottom: 14 }}>{f.text}</p>
              <span className="flag-feat">{f.tag}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* 4. Governance under PORA */}
      <Section id="governance" eyebrow="Governance" title={GOVERNANCE.title} lead={GOVERNANCE.lead}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 40, alignItems: 'start' }}>
          <div style={CARD}>
            <div style={{ ...MONO, marginBottom: 16 }}>PORA · Validator architecture</div>
            {TIERS.map((t, i) => (
              <div key={t.body} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, padding: '12px 0', borderTop: i ? '1px solid rgba(0,0,0,.08)' : 'none', fontSize: 14.5 }}>
                <span style={{ color: '#0a0a0c', fontWeight: t.tier === 'Steward' ? 600 : 400 }}>{t.body}</span>
                <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: 'var(--purple-deep)' }}>{t.tier}</span>
              </div>
            ))}
          </div>
          <div>
            <div style={{ ...CARD_TITLE, fontSize: 22 }}>{GOVERNANCE.subtitle}</div>
            {GOVERNANCE.body.map(p => <p key={p} style={{ ...TEXT, marginBottom: 14 }}>{p}</p>)}
            <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 24px' }}>
              {GOVERNANCE.facts.map(f => (
                <div key={f.k}>
                  <div style={{ ...MONO, fontSize: 10, marginBottom: 4 }}>{f.k}</div>
                  <div style={{ fontSize: 14.5, color: '#0a0a0c' }}>{f.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* 5. Programs */}
      <Section id="programs" eyebrow="Programs" title="Foundation programs." bg="#f6f4f1"
        lead="Four institutional programs through which the Foundation deploys resources, advances research, and supports the development of public-interest infrastructure.">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
          {PROGRAMS.map(p => (
            <div key={p.title} style={{ ...CARD, background: '#fff', display: 'flex', flexDirection: 'column' }}>
              <div style={{ ...MONO, marginBottom: 12 }}>{p.num}</div>
              <div style={CARD_TITLE}>{p.title}</div>
              <p style={{ ...TEXT, marginBottom: 16 }}>{p.text}</p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
                {p.tags.map(t => <span key={t} className="flag-feat">{t}</span>)}
              </div>
              <a href={p.href} target={p.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                style={{ marginTop: 'auto', fontSize: 14, fontWeight: 600, color: 'var(--purple-deep)', textDecoration: 'none' }}>{p.cta} →</a>
            </div>
          ))}
        </div>
      </Section>

      {/* 6. Leadership & structure */}
      <Section id="leadership" eyebrow="Leadership" title="Leadership & structure."
        lead="The Foundation operates under a governance structure designed for institutional accountability — and is operated by a team committed to the long-term stewardship of the Alkebuleum ecosystem.">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
          {ROLES.map(r => (
            <div key={r.title} style={CARD}>
              <div style={{ ...MONO, marginBottom: 12 }}>{r.num}</div>
              <div style={CARD_TITLE}>{r.title}</div>
              <p style={TEXT}>{r.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 7. The team */}
      <Section id="team" eyebrow="The team" title="The people behind the Foundation" bg="#f6f4f1">
        {TEAM.map(g => (
          <div key={g.label} style={{ marginTop: 28 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
              <span style={{ ...MONO, whiteSpace: 'nowrap' }}>{g.label}</span>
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
      </Section>

      <Footer />
    </>
  )
}
