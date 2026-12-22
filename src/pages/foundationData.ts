// From foundation.alkebuleum.org (22 Dec 2026): the Foundation site is retiring and
// alkebuleum.org is the Foundation's home. Wording kept as it was there.

export const MANDATE = {
  title: "The Foundation's mandate.",
  lead: 'The Foundation does not control the network. It stewards it — ensuring the infrastructure is developed and maintained to standards appropriate for public-interest use.',
  body: [
    'The Alkebuleum Foundation is the institutional steward of the Alkebuleum network. Our remit is governance, technical integrity, and institutional coordination — ensuring the network operates to the standards required by governments, regulated institutions, and the African public.',
    'We do not build for speculation. We build for institutions that need transparent systems, verifiable records, and accountable digital infrastructure designed for African realities.',
  ],
  quote: '“A ledger of trust, built by Africa — for the institutions that serve her.”',
}

export const PRINCIPLES = [
  { num: 'P.01', title: 'Sovereign Trust', text: 'Africa requires trusted digital infrastructure that reflects African realities — not systems imported from contexts that do not apply.' },
  { num: 'P.02', title: 'Reputable Authority', text: 'Network security and validation rest with accredited institutions — governments, banks, universities, and trusted public bodies — under PORA governance.' },
  { num: 'P.03', title: 'Institutional Utility', text: 'The infrastructure is engineered for identity, documents, payments, registries, and institutional coordination. Not for speculation.' },
  { num: 'P.04', title: 'Open Participation', text: 'Built for Africa and her diaspora — and open to global partners engaging with Africa in good faith.' },
]

export const FOCUS = [
  { title: 'Digital Identity & Sovereign Credentials', text: 'Verifiable, privacy-preserving, portable digital identity for citizens and institutions — with zero-knowledge proofs where confidentiality is required.', tag: 'AfPass · Identity Layer' },
  { title: 'Document Registries & Institutional Signing', text: 'On-chain registration, authentication, and verification of official documents — land titles, civil records, certificates, contracts.', tag: 'DRIS' },
  { title: 'Payments & Financial Access', text: 'Cross-border settlement and financial inclusion infrastructure for underserved communities, regulated institutions, and the African diaspora.', tag: 'Alkecoin (ALKE) · JollofSwap' },
  { title: 'Public Records & Civil Administration', text: 'Verifiable infrastructure for land registries, procurement, civil service records, and public-interest data — designed for audit and transparency.', tag: 'Network · DRIS Integrations' },
  { title: 'Governance Infrastructure & Coordination', text: 'On-chain governance instruments for institutions, member organisations, and community bodies that require transparent decision records.', tag: 'uGov · PORA' },
  { title: 'Sovereign AI & Assistive Systems', text: 'African-aligned AI infrastructure that operates over network identity and finance primitives — with provenance, accountability, and institutional trust.', tag: 'ALKÉ Network app · Kedo AI' },
]

export const TIERS = [
  { body: 'Sovereign Bodies', tier: 'Tier 01' },
  { body: 'Central Banks & Regulators', tier: 'Tier 01' },
  { body: 'Universities & Research Institutes', tier: 'Tier 02' },
  { body: 'Accredited Financial Institutions', tier: 'Tier 02' },
  { body: 'Civic Bodies & Diaspora Orgs', tier: 'Tier 03' },
  { body: 'Alkebuleum Foundation', tier: 'Steward' },
]

export const GOVERNANCE = {
  title: 'Governance under PORA.',
  lead: 'Proof of Reputable Authority places accredited institutions at the centre of network validation — aligning blockchain security with the institutional accountability the public sector requires.',
  subtitle: 'An accountable validator set.',
  body: [
    'Where conventional public chains rely on anonymous capital, PORA places identifiable, accredited institutions at the centre of network operation. Each validator is a known body, bound by reputational and institutional accountability beyond the protocol itself.',
    'The Foundation accredits validators, publishes governance policy, and maintains the standards that define eligibility — balancing technical competence with institutional integrity.',
  ],
  facts: [
    { k: 'Consensus', v: 'Proof of Reputable Authority' },
    { k: 'Validator Set', v: 'Accredited institutions, tiered' },
    { k: 'Accreditation', v: 'Foundation-administered' },
    { k: 'Governance', v: 'Public · published · revisable' },
  ],
}

export const PROGRAMS = [
  { num: 'P · 01', title: 'Institutional Deployment Support', text: 'Technical guidance, governance alignment, and deployment coordination for governments and institutions integrating Alkebuleum infrastructure — from pilot scope through to production rollout.', tags: ['AlkeLedger setup', 'Identity', 'Document Registries', 'Public Records', 'Payments'], cta: 'Request a Briefing', href: 'mailto:info@alkebuleum.org?subject=Deployment%20Inquiry' },
  { num: 'P · 02', title: 'Research & Protocol Development', text: 'Independent research aligned with the Alkebuleum whitepaper — protocol design, cryptography, consensus refinement, and emerging convergence with sovereign AI infrastructure.', tags: ['Protocol', 'Cryptography', 'Consensus', 'AI Infrastructure'], cta: 'Read the Whitepaper', href: '/whitepaper.html' },
  { num: 'P · 03', title: 'Ecosystem Grants', text: "Direct funding for open-source contributors building public goods on the Alkebuleum network. Proposals are submitted and reviewed on-chain through the Foundation's governance framework.", tags: ['Developer Tooling', 'Security & Audits', 'Documentation', 'Community Infrastructure'], cta: 'Submit a Proposal', href: 'https://ugov.cc' },
  { num: 'P · 04', title: 'Policy & Institutional Advisory', text: 'Engagement with regulators, development finance institutions, and multilateral bodies on digital infrastructure policy, blockchain governance, and sovereign technology standards for Africa.', tags: ['Regulation', 'Standards', 'DFI Engagement', 'Multilateral'], cta: 'Open Policy Dialogue', href: 'mailto:info@alkebuleum.org?subject=Policy%20Engagement' },
]
