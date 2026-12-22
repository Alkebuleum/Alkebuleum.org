import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const CAPABILITIES = [
  { title: 'Institutional records', desc: 'Organizations keep official records on their own AlkeLedger and anchor them to Alke Network — creating a permanent, tamper-resistant audit trail that external parties can verify independently.' },
  { title: 'Document anchoring', desc: 'Certificates, contracts, deeds, licenses, and any signed document can be anchored with a cryptographic proof — making forgery detectable and verification instant.' },
  { title: 'Audit trails', desc: 'Every entry to AlkeLedger is immutable and timestamped. Institutions have a complete, non-repudiable record of organizational activity for compliance and accountability.' },
  { title: 'Trusted activity logs', desc: 'Organizations write their activity — disbursements, approvals, issuances — to their own ledger; the proofs anchored on Alke Network make it publicly verifiable without exposing private data.' },
  { title: 'Cross-institutional trust', desc: 'Records anchored by one institution can be verified by any other institution or individual on the network — without manual verification processes or intermediaries.' },
  { title: 'Public-sector ready', desc: 'AlkeLedger is designed for the compliance, auditability, and accountability requirements of governments, ministries, and public sector agencies.' },
]

const USECASES = [
  { label: 'Land registries', desc: 'Property deeds anchored on-chain, eliminating paper-based disputes and enabling digital collateral.' },
  { label: 'Academic credentials', desc: 'Diplomas and certificates issued with verifiable, tamper-proof blockchain anchors — for graduates and employers.' },
  { label: 'Corporate governance', desc: 'Board resolutions, financial disclosures, and compliance records — permanently recorded and independently auditable.' },
  { label: 'Public procurement', desc: 'Tender awards, contracts, and procurement records anchored for public accountability and transparency.' },
  { label: 'NGO accountability', desc: 'Nonprofit disbursements, impact records, and donor reporting anchored to build institutional credibility.' },
]

const STEPS = [
  { num: '01', title: 'Set up with the Foundation', desc: 'The Alkebuleum Foundation works with your organization to design its ledger: what it records, who can write to it, who can read it, and what is proven publicly.' },
  { num: '02', title: 'Run your own sovereign ledger', desc: "Your AlkeLedger is your organization's own ledger — custom to how you work, under your control, with your private data staying inside it." },
  { num: '03', title: 'Anchor it to Alke Network', desc: 'Your ledger regularly anchors cryptographic proofs of its records to the Alke Network mainnet, so anyone can verify them without seeing the data. The mainnet is moving to post-quantum security, so those proofs are built to last.' },
]

const ECOSYSTEM = [
  { name: 'Alkebuleum Council', desc: 'Governance and reputable authority for the network.', href: '/council' },
  { name: 'AlkePay', desc: 'Payments that automatically anchor to AlkeLedger.', href: '/alkepay' },
  { name: 'AlkeID', desc: 'Identity infrastructure underlying ledger participation.', href: '/alkeid' },
  { name: 'AlkeCredit', desc: 'Credit reputation built from ledger activity.', href: '/alkecredit' },
  { name: 'ALKE', desc: 'Native asset powering ledger transactions.', href: '/alkecoin' },
]

export default function AlkeLedger() {
  return (
    <>
      <Helmet>
        <title>AlkeLedger | Your Organization's Own Ledger, Anchored to Alke Network</title>
        <meta name="description" content="AlkeLedger: your organization's own sovereign ledger, set up with the Alkebuleum Foundation and anchored to Alke Network, the public mainnet moving to post-quantum security." />
        <link rel="canonical" href="https://alkebuleum.org/alkeledger" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://alkebuleum.org/alkeledger" />
        <meta property="og:title" content="AlkeLedger | Your Organization's Own Ledger, Anchored to Alke Network" />
        <meta property="og:description" content="AlkeLedger: your organization's own sovereign ledger, set up with the Alkebuleum Foundation and anchored to Alke Network, the public mainnet moving to post-quantum security." />
        <meta property="og:image" content="https://alkebuleum.org/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AlkeLedger | Your Organization's Own Ledger, Anchored to Alke Network" />
        <meta name="twitter:description" content="AlkeLedger: your organization's own sovereign ledger, set up with the Alkebuleum Foundation and anchored to Alke Network, the public mainnet moving to post-quantum security." />
        <meta name="twitter:image" content="https://alkebuleum.org/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "AlkeLedger | Your Organization's Own Ledger, Anchored to Alke Network",
          "url": "https://alkebuleum.org/alkeledger",
          "description": "AlkeLedger: your organization's own sovereign ledger, set up with the Alkebuleum Foundation and anchored to Alke Network, the public mainnet moving to post-quantum security.",
          "publisher": { "@id": "https://alkebuleum.org/#organization" }
        })}</script>
      </Helmet>

      <section className="hero" style={{ minHeight: '38vh', paddingBottom: 80 }}>
        <div className="hero-glow" />
        <Navbar />
        <div className="hero-inner" style={{ paddingTop: 60 }}>
          <span className="eyebrow" style={{ color: 'var(--accent)', marginBottom: 20, display: 'block' }}>— Institutional ledger</span>
          <h1 className="hero-title" style={{ fontSize: 'clamp(36px,5vw,64px)' }}>Alke<span style={{ color: 'var(--purple)' }}>Ledger</span></h1>
          <p className="hero-sub" style={{ maxWidth: 600 }}>
            Your organization's own sovereign ledger, anchored to Alke Network. Set up with the Alkebuleum Foundation, run by you, and provable to anyone, with the mainnet moving to post-quantum security.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 32 }}>
            <a className="btn btn-primary" href="mailto:info@alkebuleum.org?subject=AlkeLedger%20setup">Set up your ledger →</a>
            <Link className="btn btn-dark" to="/foundation">The Foundation →</Link>
          </div>
        </div>
      </section>

      <section className="sec sec-white">
        <div className="wrap" style={{ maxWidth: 780 }}>
          <span className="eyebrow" style={{ marginBottom: 16, display: 'block' }}>— What is AlkeLedger</span>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 500, letterSpacing: '-.025em', marginBottom: 24 }}>A trusted ledger for institutions</h2>
          <p style={{ color: 'var(--ink-mute)', lineHeight: 1.8, fontSize: 15 }}>
            AlkeLedger is a custom, sovereign ledger for one organization — a government body, an enterprise, a nonprofit, a university or a community — that needs to record, verify, and share trusted activity without relying on third-party intermediaries. Each organization gets its own ledger, built around how it works, and the Alkebuleum Foundation helps set it up.
          </p>
          <p style={{ color: 'var(--ink-mute)', lineHeight: 1.8, fontSize: 15, marginTop: 16 }}>
            Every AlkeLedger is anchored to Alke Network, the public mainnet: proofs of its records are written there, so each record becomes permanently timestamped and cryptographically verifiable while the data itself stays with the organization. Any authorized party — whether a counterpart institution, a regulator, or an individual — can verify the record independently, without contacting the original issuer.
          </p>
          <p style={{ color: 'var(--ink-mute)', lineHeight: 1.8, fontSize: 15, marginTop: 16 }}>
            AlkeLedger is where AlkeID (identity), AlkePay (payments), and AlkeCredit (credit) keep an organization's records — and Alke Network is where every ledger proves them.
          </p>
        </div>
      </section>

      <section className="sec" id="how-it-works">
        <div className="wrap">
          <span className="eyebrow" style={{ marginBottom: 16, display: 'block' }}>— How it works</span>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 500, letterSpacing: '-.025em', marginBottom: 40 }}>Your ledger, anchored to Alke Network</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            {STEPS.map(s => (
              <div key={s.num} style={{ background: '#fff', border: '1px solid var(--line)', borderRadius: 14, padding: '24px 26px' }}>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: 'var(--purple-deep)', marginBottom: 12 }}>{s.num}</div>
                <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 500, fontSize: 17, marginBottom: 10 }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--ink-mute)', lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-white">
        <div className="wrap">
          <span className="eyebrow" style={{ marginBottom: 16, display: 'block' }}>— Capabilities</span>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 500, letterSpacing: '-.025em', marginBottom: 40 }}>What AlkeLedger enables</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
            {CAPABILITIES.map(c => (
              <div key={c.title} style={{ border: '1px solid var(--line)', borderRadius: 14, padding: '24px 26px' }}>
                <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 500, fontSize: 16, marginBottom: 10 }}>{c.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--ink-mute)', lineHeight: 1.6, margin: 0 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-white">
        <div className="wrap">
          <span className="eyebrow" style={{ marginBottom: 16, display: 'block' }}>— Use cases</span>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 500, letterSpacing: '-.025em', marginBottom: 40 }}>Who uses AlkeLedger</h2>
          <div style={{ border: '1px solid var(--line)', borderRadius: 16, overflow: 'hidden' }}>
            {USECASES.map((u, i) => (
              <div key={u.label} style={{
                display: 'grid', gridTemplateColumns: '200px 1fr',
                padding: '18px 28px',
                borderBottom: i < USECASES.length - 1 ? '1px solid var(--line)' : undefined,
                background: i % 2 === 0 ? 'transparent' : 'rgba(0,0,0,.015)',
              }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)' }}>{u.label}</span>
                <span style={{ fontSize: 14, color: 'var(--ink-mute)', lineHeight: 1.6 }}>{u.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap" style={{ maxWidth: 700 }}>
          <span className="eyebrow" style={{ marginBottom: 16, display: 'block' }}>— Get started</span>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 500, letterSpacing: '-.025em', marginBottom: 20 }}>Anchor your institution's records</h2>
          <p style={{ color: 'var(--ink-mute)', lineHeight: 1.8, fontSize: 15, marginBottom: 28 }}>
            The Alkebuleum Foundation helps organizations set up their own AlkeLedger and anchor it to Alke Network — from the first design through to running it. Council institutions can also validate the network itself. Contact the Foundation to begin.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a className="btn btn-primary" href="mailto:info@alkebuleum.org?subject=AlkeLedger%20setup">Contact the Foundation →</a>
            <Link className="btn btn-dark" to="/council">Learn about the Council →</Link>
          </div>
        </div>
      </section>

      <section className="sec sec-white">
        <div className="wrap">
          <span className="eyebrow" style={{ marginBottom: 16, display: 'block' }}>— Trust infrastructure</span>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 500, letterSpacing: '-.025em', marginBottom: 32 }}>Explore the ecosystem</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
            {ECOSYSTEM.map(e => (
              <Link key={e.name} to={e.href} style={{ border: '1px solid var(--line)', borderRadius: 12, padding: '20px 22px', textDecoration: 'none', display: 'block', color: 'inherit' }}>
                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 600, fontSize: 15, marginBottom: 8, color: 'var(--purple-deep)' }}>{e.name}</div>
                <div style={{ fontSize: 13, color: 'var(--ink-mute)', lineHeight: 1.5 }}>{e.desc}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
