'use client'
import { useEffect, useRef, useState } from 'react'

const OCCASIONS = [
  {
    id: 'birthday', label: '🎂 Birthday', accent: '#f472b6', price: '₹100',
    icon: '🌳', occasion: 'Birthday Tree',
    message: '"A tree planted in your name on your special day — growing, breathing, thriving."',
    inputLabel: "Recipient's name", placeholder: 'e.g. Priya Sharma',
    href: '/donate/occasion/birthday',
  },
  {
    id: 'anniversary', label: '💍 Anniversary', accent: '#f59e0b', price: '₹250',
    icon: '🌿', occasion: 'Anniversary Tree',
    message: '"A tree that grows as strong as your love — rooted, lasting, alive."',
    inputLabel: "Couple's names", placeholder: 'e.g. Raj & Meena',
    href: '/donate/occasion/anniversary',
  },
  {
    id: 'memory', label: '🕯 In Memory', accent: '#a78bfa', price: '₹100',
    icon: '🕯', occasion: 'Memorial Tree',
    message: '"A living tribute — their memory grows in the shade of this tree."',
    inputLabel: 'In memory of', placeholder: 'e.g. Ramaiah Gowda',
    href: '/donate/occasion/memory',
  },
  {
    id: 'festival', label: '🎊 Festival', accent: '#fb923c', price: '₹100',
    icon: '🎊', occasion: 'Festival Tree',
    message: '"Celebrate the season with a tree that gives back to the earth every year."',
    inputLabel: 'Gift to', placeholder: 'e.g. The Sharma Family',
    href: '/donate/occasion/festival',
  },
  {
    id: 'baby', label: '👶 New Baby', accent: '#34d399', price: '₹250',
    icon: '👶', occasion: 'Welcome Tree',
    message: '"A tree planted on the day you arrived — growing alongside you for years to come."',
    inputLabel: "Baby's name", placeholder: 'e.g. Arjun Kumar',
    href: '/donate/occasion/baby',
  },
  {
    id: 'corporate', label: '🏢 Corporate', accent: '#38bdf8', price: '₹500',
    icon: '🏢', occasion: 'Corporate Milestone',
    message: '"Marking your milestone with a forest — verified, tracked and ESG-ready."',
    inputLabel: 'Company / team name', placeholder: 'e.g. Infosys Foundation',
    href: '/donate/occasion/corporate',
  },
  {
    id: 'custom', label: '🎁 Custom', accent: '#97BC62', price: '₹100',
    icon: '🎁', occasion: 'Custom Gift Tree',
    message: '"Your words, your tree, your story — personalised and tracked forever."',
    inputLabel: 'Your occasion / name', placeholder: 'e.g. Thank you, Suresh!',
    href: '/donate/occasion/custom',
  },
]

function OccasionCard({ occ }: { occ: typeof OCCASIONS[0] }) {
  const [name, setName] = useState('')

  return (
    <article className="occ-card" aria-label={`${occ.label} tree gift`}>
      <div className="occ-card__accent" style={{ background: `linear-gradient(90deg,${occ.accent},transparent)` }} />

      {/* Certificate preview */}
      <div className="occ-cert">
        <div className="occ-cert__top">
          <span className="cert-logo">Eco<span>Tree</span></span>
          <span className="cert-badge">Certificate</span>
        </div>
        <span className="occ-cert__icon">{occ.icon}</span>
        <div className="occ-cert__occasion">{occ.occasion}</div>
        <div className="occ-cert__name">{name || 'Recipient\'s Name'}</div>
        <div className="occ-cert__message">{occ.message}</div>
        <div className="occ-cert__footer">
          <span className="cert-code">SM-BLR-2026-00{Math.floor(4820 + OCCASIONS.findIndex(o => o.id === occ.id))}</span>
          <div className="cert-qr" aria-hidden="true" />
        </div>
      </div>

      {/* Card body */}
      <div className="occ-card__body">
        <div className="occ-card__label">{occ.label}</div>
        <div className="occ-input-wrap">
          <label className="occ-input-label">{occ.inputLabel}</label>
          <input
            className="occ-input"
            type="text"
            placeholder={occ.placeholder}
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>
        <a href={occ.href} className="occ-cta" style={{ background: occ.id === 'corporate' ? '#0369a1' : 'var(--clr-primary)' }}>
          🌱 Plant This Tree <span className="occ-price">{occ.price}</span>
        </a>
      </div>
    </article>
  )
}

export default function OccasionGifting() {
  const sectionRef = useRef<HTMLElement>(null)
  const triggered  = useRef(false)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting && !triggered.current) {
          triggered.current = true
          document.getElementById('s11header')?.classList.add('visible')
          document.querySelectorAll('.occ-card').forEach((c, i) => {
            setTimeout(() => c.classList.add('visible'), i * 80)
          })
          observer.disconnect()
        }
      })
    }, { threshold: 0.1 })
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const filtered = filter === 'all' ? OCCASIONS : OCCASIONS.filter(o => o.id === filter)

  return (
    <section className="s11" ref={sectionRef} aria-label="Occasion tree gifting">
      <div className="s11__container">

        {/* Header */}
        <header className="s11__header" id="s11header">
          <span className="s11__eyebrow">🎁 Gift a tree</span>
          <h2 className="s11__h2">Plant a tree. <em>Gift a memory.</em></h2>
          <p className="s11__sub">The most meaningful gift — a tree that grows for years and lives on a personal dashboard.</p>
        </header>

        {/* Filter tabs */}
        <div className="s11__tabs" role="tablist">
          <button className={`s11-tab${filter === 'all' ? ' active' : ''}`} onClick={() => setFilter('all')}>All</button>
          {OCCASIONS.map(o => (
            <button
              key={o.id}
              className={`s11-tab${filter === o.id ? ' active' : ''}`}
              onClick={() => setFilter(o.id)}
            >
              {o.label}
            </button>
          ))}
        </div>

        {/* Cards track */}
        <div className="s11__track-wrap">
          <div className="s11__track">
            {filtered.map(occ => <OccasionCard key={occ.id} occ={occ} />)}
          </div>
        </div>

        <p className="s11__note">
          Certificate sent instantly by email · 80G tax benefit · Tree tracked for 3 years
        </p>
      </div>

      <style>{`
        .s11{background:var(--clr-dark-bg);background-image:radial-gradient(ellipse 70% 60% at 50% -10%,rgba(151,188,98,0.07) 0%,transparent 60%),radial-gradient(ellipse 40% 50% at 90% 80%,rgba(212,168,83,0.05) 0%,transparent 55%);padding:56px 0 64px;position:relative;overflow:hidden}
        .s11__container{max-width:var(--max-w);margin:0 auto;padding:0 1.5rem;position:relative;z-index:1}
        .s11__header{text-align:center;margin-bottom:2rem;opacity:0;transform:translateY(14px)}
        .s11__header.visible{animation:fadeUp 0.6s ease forwards}
        .s11__eyebrow{display:inline-flex;align-items:center;gap:0.5rem;font-size:0.75rem;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:var(--clr-gold);background:rgba(212,168,83,0.1);border:1px solid rgba(212,168,83,0.22);border-radius:999px;padding:0.3rem 0.9rem;margin-bottom:1rem;display:block;width:fit-content;margin-left:auto;margin-right:auto}
        .s11__h2{font-family:var(--font-display);font-size:clamp(1.75rem,3vw,2.5rem);font-weight:700;color:#fff;line-height:1.2;letter-spacing:-0.02em;margin-bottom:0.75rem}
        .s11__h2 em{font-style:italic;color:var(--clr-moss)}
        .s11__sub{font-size:1.125rem;color:rgba(255,255,255,0.65);line-height:1.75;max-width:480px;margin:0 auto}
        .s11__tabs{display:flex;gap:0.5rem;margin-bottom:2rem;overflow-x:auto;padding-bottom:0.5rem;scrollbar-width:none}
        .s11__tabs::-webkit-scrollbar{display:none}
        .s11-tab{font-family:var(--font-body);font-size:0.875rem;font-weight:500;color:rgba(255,255,255,0.58);background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);border-radius:999px;padding:0.45rem 1rem;cursor:pointer;white-space:nowrap;transition:all 0.25s ease;flex-shrink:0}
        .s11-tab:hover{color:rgba(255,255,255,0.85);background:rgba(255,255,255,0.1)}
        .s11-tab.active{color:#fff;background:var(--clr-primary);border-color:var(--clr-primary);box-shadow:0 2px 12px rgba(44,95,45,0.4)}
        .s11__track-wrap{position:relative}
        .s11__track-wrap::after{content:'';position:absolute;top:0;right:0;bottom:0;width:60px;background:linear-gradient(270deg,var(--clr-dark-bg),transparent);pointer-events:none;z-index:2}
        .s11__track{display:flex;gap:1.25rem;overflow-x:auto;padding:0.25rem 0 1rem;scrollbar-width:none;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch}
        .s11__track::-webkit-scrollbar{display:none}
        .occ-card{flex-shrink:0;width:280px;background:#1E4D2B;border:1px solid rgba(255,255,255,0.07);border-radius:22px;overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,0.3);scroll-snap-align:start;transition:border-color 0.28s,transform 0.28s ease;cursor:pointer;opacity:0;transform:translateY(20px)}
        .occ-card.visible{animation:cardUp 0.6s ease forwards}
        .occ-card:hover{border-color:rgba(151,188,98,0.3);transform:translateY(-4px)}
        .occ-card__accent{height:3px}
        .occ-cert{margin:1rem 1rem 0;background:#F7F5F0;border-radius:14px;padding:1rem;position:relative;overflow:hidden}
        .occ-cert::before{content:'';position:absolute;inset:4px;border:1px solid rgba(212,168,83,0.25);border-radius:10px;pointer-events:none}
        .occ-cert__top{display:flex;align-items:center;justify-content:space-between;margin-bottom:0.75rem}
        .cert-logo{font-family:var(--font-display);font-size:0.75rem;font-weight:700;color:var(--clr-primary);letter-spacing:-0.01em}
        .cert-logo span{color:var(--clr-moss)}
        .cert-badge{font-size:0.55rem;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:var(--clr-gold);background:rgba(212,168,83,0.12);border:1px solid rgba(212,168,83,0.25);border-radius:999px;padding:2px 6px}
        .occ-cert__icon{display:block;text-align:center;font-size:2rem;margin-bottom:0.5rem}
        .occ-cert__occasion{font-family:var(--font-display);font-size:0.875rem;font-weight:600;color:var(--clr-dark-bg);text-align:center;margin-bottom:0.5rem;line-height:1.2}
        .occ-cert__name{text-align:center;font-family:var(--font-display);font-size:0.8rem;font-style:italic;color:var(--clr-primary);border-bottom:1px dashed rgba(44,95,45,0.25);padding-bottom:0.25rem;margin-bottom:0.5rem;min-height:22px}
        .occ-cert__message{font-size:0.62rem;color:#6B7280;text-align:center;line-height:1.5;font-style:italic}
        .occ-cert__footer{display:flex;align-items:center;justify-content:space-between;margin-top:0.75rem;padding-top:0.5rem;border-top:1px solid rgba(0,0,0,0.07)}
        .cert-code{font-size:0.52rem;font-family:'Courier New',monospace;color:#6B7280;letter-spacing:0.04em}
        .cert-qr{width:20px;height:20px;background:repeating-linear-gradient(0deg,#1a1a1a 0px,#1a1a1a 3px,transparent 3px,transparent 6px),repeating-linear-gradient(90deg,#1a1a1a 0px,#1a1a1a 3px,transparent 3px,transparent 6px);border-radius:3px;opacity:0.6}
        .occ-card__body{padding:1rem;display:flex;flex-direction:column;gap:0.75rem}
        .occ-card__label{font-size:0.875rem;font-weight:600;color:#fff}
        .occ-input-wrap{display:flex;flex-direction:column;gap:0.25rem}
        .occ-input-label{font-size:0.65rem;font-weight:500;color:rgba(255,255,255,0.55);letter-spacing:0.04em}
        .occ-input{width:100%;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.12);border-radius:10px;padding:0.55rem 0.75rem;font-family:var(--font-body);font-size:0.875rem;color:#fff;outline:none;transition:border-color 0.15s,background 0.15s}
        .occ-input::placeholder{color:rgba(255,255,255,0.3)}
        .occ-input:focus{border-color:rgba(151,188,98,0.4);background:rgba(255,255,255,0.1)}
        .occ-cta{display:flex;align-items:center;justify-content:center;gap:0.5rem;font-family:var(--font-body);font-size:0.875rem;font-weight:600;color:#fff;border:none;border-radius:10px;padding:0.7rem;cursor:pointer;text-decoration:none;box-shadow:0 4px 14px rgba(44,95,45,0.4);transition:all 0.28s ease;width:100%}
        .occ-cta:hover{transform:translateY(-1px);box-shadow:0 6px 20px rgba(44,95,45,0.5)}
        .occ-price{background:rgba(255,255,255,0.2);border-radius:999px;padding:0.15rem 0.5rem;font-size:0.75rem;font-weight:700}
        .s11__note{text-align:center;margin-top:1.5rem;font-size:0.75rem;color:rgba(255,255,255,0.35);letter-spacing:0.04em}
        @media(max-width:768px){.occ-card{width:240px}}
        @media(max-width:480px){.occ-card{width:220px}.s11__tabs{gap:0.25rem}.s11-tab{padding:0.4rem 0.75rem;font-size:0.75rem}}
      `}</style>
    </section>
  )
}
