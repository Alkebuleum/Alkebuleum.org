import { Link } from 'react-router-dom'
import { TEAM } from '../../pages/teamData'

// The Foundation on the home page, next to the Council it works with (owner,
// 22 Dec 2026: alkebuleum.org is the Foundation's home now).
const NOT_ON_HOME = ['Putugal Johnson']

export default function FoundationSection() {
  // 10 faces, two rows of five (owner's pick, 22 Dec 2026): everyone but the names left out
  // here; the full team is on /foundation.
  const people = TEAM.flatMap(g => g.members).filter(m => !NOT_ON_HOME.includes(m.name))
  return (
    <section className="sec" id="foundation" style={{ background: '#f6f4f1' }}>
      <div className="wrap" style={{ maxWidth: 1100 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 40, alignItems: 'center' }}>
          <div>
            <span className="eyebrow">— The Foundation</span>
            <h2 style={{ marginTop: 16, marginBottom: 16, fontFamily: "'Space Grotesk',sans-serif", fontWeight: 500, fontSize: 'clamp(28px,3vw,42px)', letterSpacing: '-.02em' }}>
              Stewarded by the Alkebuleum Foundation.
            </h2>
            <p style={{ color: 'var(--ink-mute)', fontSize: 15.5, lineHeight: 1.7, marginBottom: 24, maxWidth: 520 }}>
              The Foundation does not control the network. It stewards it — working with the Alkebuleum Council on governance and technical integrity, and helping organizations set up their own AlkeLedger: a sovereign ledger anchored to Alke Network.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link className="btn btn-violet" to="/foundation">Meet the Foundation →</Link>
              <Link className="btn btn-outline" to="/alkeledger" style={{ color: '#0a0a0c', borderColor: 'rgba(0,0,0,.2)' }}>AlkeLedger</Link>
              <a className="btn btn-outline" href="https://council.alkebuleum.org" target="_blank" rel="noopener noreferrer" style={{ color: '#0a0a0c', borderColor: 'rgba(0,0,0,.2)' }}>The Council</a>
            </div>
          </div>
          <Link to="/foundation#team" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10, textDecoration: 'none' }} aria-label="The Foundation team">
            {people.slice(0, 10).map(m => (
              <div key={m.name} title={`${m.name} · ${m.role}`} style={{ aspectRatio: '1 / 1', borderRadius: 14, overflow: 'hidden', background: '#e9e6e1' }}>
                <img src={m.photo} alt={m.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
            ))}
          </Link>
        </div>
      </div>
    </section>
  )
}
