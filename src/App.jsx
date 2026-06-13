import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Phone,
  MapPin,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  Star,
  Clock,
  Calendar,
  Menu,
  X,
  Flame,
  Wine,
  Martini,
  Beef,
  Soup,
  Utensils,
  BookOpen,
  Music,
  Award,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

/* ----------------------------------------------------------------
   Constants / Content
---------------------------------------------------------------- */
const PHONE_DISPLAY = '(330) 701-9303'
const PHONE_TEL = '+13307019303'
const ADDRESS = '1288 Weathervane Ln, Akron, OH 44313'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'The Story', href: '#story' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Reserve', href: '#reserve' },
]

const SERVICES_FULL = [
  {
    icon: Utensils,
    title: 'Small Plates',
    text: 'Calamari with chorizo & calabrian peppers, black-pepper risotto arancini, tenderloin steak flatbread, and andouille sausage with polenta.',
  },
  {
    icon: Soup,
    title: 'First & Second',
    text: 'Seared tuna over soba with thai peanut, tomato-artichoke soup with parmesan crouton, and the wedge with nueske bacon and soft egg.',
  },
  {
    icon: Beef,
    title: 'The Mains',
    text: 'Porcini-rubbed duck breast, bleu-crusted strip steak, shrimp & scallop over apple-bacon risotto, and blackened chicken alfredo.',
  },
  {
    icon: Martini,
    title: 'Craft Cocktails',
    text: 'Mixologist Kayla’s originals — including the “Casino Royale” surprise roulette. Balanced, nuanced, and unforgettable.',
  },
  {
    icon: Wine,
    title: 'Retail Wine',
    text: 'One of the area’s first retail wine programs — select bottles offered at retail pricing every Monday and Tuesday.',
  },
  {
    icon: BookOpen,
    title: 'Monthly Chapters',
    text: 'A reimagined menu every month. June’s chapter revisits owner David Glenny’s Bricco classics, told Stirling style.',
  },
]

/* ----------------------------------------------------------------
   Navbar
---------------------------------------------------------------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
          scrolled ? 'glass shadow-lg shadow-black/40' : 'bg-transparent'
        } rounded-full px-4 sm:px-6 py-2.5 w-[calc(100%-2rem)] max-w-5xl`}
      >
        <div className="flex items-center justify-between gap-6">
          <a href="#home" className="flex items-center gap-2.5 group">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-primary/50 bg-deep">
              <span className="font-serif italic font-semibold text-primary text-lg leading-none">S</span>
              <span className="absolute inset-0 rounded-full ring-1 ring-primary/20 group-hover:ring-primary/50 transition" />
            </span>
            <span className="leading-none">
              <span className="block font-display font-bold tracking-[0.18em] text-base text-ink uppercase">
                Stirling
              </span>
              <span className="block font-mono text-[8px] uppercase tracking-[0.3em] text-primary/80">
                Akron · Est. 2023
              </span>
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium tracking-tight lift-on-hover text-ink/70 hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#reserve"
            className="hidden lg:inline-flex magnetic-btn items-center gap-1.5 bg-primary text-deep px-4 py-2 rounded-full text-sm font-semibold shadow-lg shadow-primary/20"
          >
            Reserve a Table
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
          </a>

          <button onClick={() => setOpen(true)} className="lg:hidden p-2 rounded-full text-ink" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[60] transition-all duration-500 lg:hidden ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-deep/95 backdrop-blur-2xl" onClick={() => setOpen(false)} />
        <div
          className={`absolute top-0 left-0 right-0 bg-background border-b border-divider rounded-b-5xl px-6 pt-8 pb-12 transition-transform duration-500 ${
            open ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <div className="flex items-center justify-between mb-10">
            <span className="font-display font-bold text-xl tracking-[0.18em] uppercase text-ink">Stirling</span>
            <button onClick={() => setOpen(false)} className="p-2 rounded-full bg-surface border border-divider">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-3xl font-semibold text-ink py-3 border-b border-divider"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="#reserve"
            onClick={() => setOpen(false)}
            className="mt-8 magnetic-btn flex items-center justify-center gap-2 bg-primary text-deep px-6 py-4 rounded-full font-semibold w-full"
          >
            Reserve a Table
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </>
  )
}

/* ----------------------------------------------------------------
   Hero
---------------------------------------------------------------- */
function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-line-1', { y: 40, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.3 })
      gsap.from('.hero-line-2', { y: 60, opacity: 0, duration: 1.2, ease: 'power3.out', delay: 0.5 })
      gsap.from('.hero-cta, .hero-meta', {
        y: 24, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.8, stagger: 0.12,
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="home" ref={heroRef} className="relative min-h-[100dvh] w-full overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=2400&q=80"
          alt="Plated fine dining at Stirling"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-deep/95 via-deep/70 to-deep/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </div>

      {/* Floating ember motes (top-right) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-[18%] h-1.5 w-1.5 rounded-full bg-accent/80 blur-[1px] animate-float" style={{ animationDelay: '0s' }} />
        <div className="absolute top-[55%] right-[10%] h-1 w-1 rounded-full bg-primary/70 animate-float" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-[40%] right-[26%] h-1 w-1 rounded-full bg-primary-light/70 animate-float" style={{ animationDelay: '3s' }} />
      </div>

      {/* Top frame */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex min-h-[100dvh] flex-col items-center justify-center text-center">
        <div className="px-6 sm:px-10 lg:px-16 max-w-4xl">
          <p className="hero-meta inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.3em] text-primary/90 mb-7 border border-primary/25 rounded-full px-4 py-1.5">
            <Star className="h-3 w-3 fill-primary text-primary" /> Akron, OH · Speakeasy & Fine Dining
          </p>
          <h1 className="font-display font-extrabold text-ink leading-[0.95] tracking-tight">
            <span className="hero-line-1 block text-4xl sm:text-5xl md:text-6xl">A new chapter,</span>
            <span
              className="hero-line-2 block font-serif italic font-medium gradient-text text-6xl sm:text-7xl md:text-8xl lg:text-9xl mt-2"
              style={{ lineHeight: '0.92' }}
            >
              every month.
            </span>
          </h1>

          <p className="hero-meta mx-auto max-w-xl text-ink/75 text-base sm:text-lg mt-8 leading-relaxed">
            A candlelit speakeasy in Akron with mellow jazz, craft cocktails, and a menu reimagined
            every month.
            <span className="text-ink"> This chapter: a tribute to owner David Glenny’s Bricco roots.</span>
          </p>

          <div className="hero-cta mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#reserve"
              className="magnetic-btn group inline-flex items-center justify-center gap-2 bg-primary text-deep font-semibold px-7 py-4 rounded-full shadow-2xl shadow-primary/30"
            >
              Reserve a Table
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={`tel:${PHONE_TEL}`}
              className="lift-on-hover inline-flex items-center justify-center gap-2 bg-white/[0.06] backdrop-blur-md text-ink border border-primary/25 font-medium px-7 py-4 rounded-full"
            >
              <Phone className="h-4 w-4" />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 right-6 sm:right-12 hidden md:flex flex-col items-center gap-2 text-ink/40">
          <span className="font-mono uppercase text-[10px] tracking-[0.3em]">Scroll</span>
          <div className="h-8 w-px bg-gradient-to-b from-primary/50 to-transparent" />
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Feature Card 1 — Signature Mains Shuffler
---------------------------------------------------------------- */
function ChapterShuffler() {
  const items = [
    { tag: 'Most ordered', label: 'Porcini Duck Breast', note: 'miso caramel jus', price: '40' },
    { tag: 'The classic', label: 'Bleu-Crusted Strip', note: 'honey garlic yukons', price: '60' },
    { tag: 'House favorite', label: 'Shrimp & Scallop', note: 'apple-bacon risotto', price: '48' },
  ]
  const [stack, setStack] = useState(items)

  useEffect(() => {
    const interval = setInterval(() => {
      setStack((prev) => {
        const next = [...prev]
        next.unshift(next.pop())
        return next
      })
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative h-44 w-full">
      {stack.map((item, i) => {
        const offset = i
        const total = stack.length
        return (
          <div
            key={item.label}
            style={{
              transform: `translate(${offset * 14}px, ${offset * 14}px) scale(${1 - offset * 0.05})`,
              zIndex: total - offset,
              opacity: 1 - offset * 0.28,
              transition: 'transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.6s ease',
            }}
            className="absolute inset-0 bg-gradient-to-br from-[#1d1810] to-surface border border-primary/15 rounded-3xl p-5 shadow-xl shadow-black/40"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-widest text-primary bg-primary/10 px-2 py-1 rounded-full">
                {item.tag}
              </span>
              <span className="font-display font-bold text-primary text-sm">${item.price}</span>
            </div>
            <div className="mt-4 font-display text-lg font-semibold text-ink leading-tight">{item.label}</div>
            <p className="font-serif italic text-muted text-sm mt-1">{item.note}</p>
            <div className="mt-3 flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="h-3.5 w-3.5 fill-primary text-primary" />
              ))}
              <span className="ml-2 font-mono text-[10px] text-muted">4.8 / 5</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ----------------------------------------------------------------
   Feature Card 2 — Signature animation: Steak-sear embers
---------------------------------------------------------------- */
function SearEmbers() {
  const [statusIdx, setStatusIdx] = useState(0)
  const [count, setCount] = useState(15)

  const statuses = [
    { text: 'On the fire · 1200°F', label: 'Searing', tone: 'accent' },
    { text: 'Bleu cheese crust set', label: 'Crusting', tone: 'primary' },
    { text: 'Resting · 4 minutes', label: 'Resting', tone: 'primary' },
    { text: 'Plated · table six', label: 'Served', tone: 'emerald' },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setStatusIdx((idx) => {
        const next = (idx + 1) % statuses.length
        if (statuses[next].label === 'Served') setCount((c) => c + 1)
        return next
      })
    }, 2300)
    return () => clearInterval(interval)
  }, [])

  // Embers rising off the sear
  const embers = [
    { left: '34%', delay: '0.0s', dur: '2.4s', size: 5 },
    { left: '42%', delay: '0.8s', dur: '2.9s', size: 3 },
    { left: '48%', delay: '0.3s', dur: '2.6s', size: 4 },
    { left: '54%', delay: '1.2s', dur: '3.0s', size: 3 },
    { left: '60%', delay: '0.5s', dur: '2.5s', size: 5 },
    { left: '66%', delay: '1.6s', dur: '2.8s', size: 3 },
    { left: '38%', delay: '1.9s', dur: '2.7s', size: 4 },
    { left: '62%', delay: '2.1s', dur: '2.6s', size: 4 },
  ]

  const status = statuses[statusIdx]
  const toneText =
    status.tone === 'emerald' ? 'text-emerald-400' :
    status.tone === 'accent' ? 'text-accent' :
    'text-primary'
  const toneDot =
    status.tone === 'emerald' ? 'bg-emerald-400' :
    status.tone === 'accent' ? 'bg-accent' :
    'bg-primary'

  return (
    <div
      className="relative h-44 w-full rounded-3xl overflow-hidden border border-primary/15"
      style={{ background: 'radial-gradient(120% 90% at 50% 110%, #3a1d0e 0%, #1a120a 45%, #0c0a07 100%)' }}
    >
      {/* Heat glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-24 w-48 rounded-full bg-accent/25 blur-3xl" />
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 h-12 w-32 rounded-full bg-primary/20 blur-2xl" />

      {/* Header strip */}
      <div className="absolute top-3 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <Flame className="h-3.5 w-3.5 text-accent" strokeWidth={2.2} />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">Wood-fired</span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="font-display font-bold text-sm text-ink tabular-nums">{String(count).padStart(2, '0')}</span>
          <span className="font-mono text-[9px] uppercase tracking-widest text-muted">plated</span>
        </div>
      </div>

      {/* Rising embers */}
      <div className="absolute inset-x-0 top-8 bottom-20 overflow-hidden">
        {embers.map((e, i) => (
          <span
            key={i}
            className="absolute bottom-0 rounded-full"
            style={{
              left: e.left,
              width: `${e.size}px`,
              height: `${e.size}px`,
              background: 'radial-gradient(circle, #F4D58A 0%, #E2A24B 45%, #B5462E 100%)',
              boxShadow: '0 0 6px 1px rgba(226,162,75,0.7)',
              animation: `ember-rise ${e.dur} ease-in ${e.delay} infinite`,
              transform: 'translateX(-50%)',
            }}
          />
        ))}
      </div>

      {/* Seared steak on the grate */}
      <svg className="absolute bottom-9 left-1/2 -translate-x-1/2 w-32 h-12" viewBox="0 0 128 48">
        <defs>
          <radialGradient id="steak-g" cx="50%" cy="35%">
            <stop offset="0%" stopColor="#6b3a23" />
            <stop offset="70%" stopColor="#3f2114" />
            <stop offset="100%" stopColor="#2a160d" />
          </radialGradient>
        </defs>
        {/* steak body */}
        <ellipse cx="64" cy="22" rx="46" ry="18" fill="url(#steak-g)" stroke="#7a4326" strokeWidth="1.5" />
        {/* sear / grill marks */}
        {[-26, -8, 10, 28].map((dx) => (
          <line key={dx} x1={64 + dx - 10} y1="12" x2={64 + dx + 8} y2="34" stroke="#1c0e07" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
        ))}
        {/* glossy highlight */}
        <ellipse cx="52" cy="15" rx="14" ry="4" fill="#9c5a33" opacity="0.5" />
        {/* grate */}
        <line x1="6" y1="40" x2="122" y2="40" stroke="#3a3024" strokeWidth="2" strokeLinecap="round" />
        <line x1="14" y1="44" x2="114" y2="44" stroke="#2a2118" strokeWidth="1.5" strokeLinecap="round" />
      </svg>

      {/* Bottom status */}
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`relative h-2 w-2 rounded-full ${toneDot}`}>
            {status.tone === 'accent' && <span className={`absolute inset-0 rounded-full ${toneDot} animate-ping`} />}
          </span>
          <span key={status.text} className={`font-mono text-[10px] truncate ${toneText}`} style={{ animation: 'ember-fadein 0.35s ease-out' }}>
            {status.text}
          </span>
        </div>
        <span className={`font-mono text-[9px] uppercase tracking-[0.2em] whitespace-nowrap pl-2 ${toneText}`}>
          {status.label}
        </span>
      </div>

      <style>{`
        @keyframes ember-rise {
          0%   { transform: translate(-50%, 0) scale(1); opacity: 0; }
          15%  { opacity: 1; }
          70%  { opacity: 0.85; }
          100% { transform: translate(-50%, -96px) scale(0.35); opacity: 0; }
        }
        @keyframes ember-fadein {
          from { opacity: 0; transform: translateY(2px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

/* ----------------------------------------------------------------
   Feature Card 3 — Reservation scheduler (cursor)
---------------------------------------------------------------- */
function ReservationScheduler() {
  const days = ['T', 'W', 'T', 'F', 'S', 'S', 'M']
  const [step, setStep] = useState(0) // 0..4
  const activeDay = 3

  useEffect(() => {
    const interval = setInterval(() => setStep((prev) => (prev + 1) % 5), 1400)
    return () => clearInterval(interval)
  }, [])

  const cursorPos = (() => {
    switch (step) {
      case 0: return { x: 8, y: 110, opacity: 0 }
      case 1: return { x: 60, y: 60, opacity: 1 }
      case 2: return { x: 60 + activeDay * 36, y: 60, opacity: 1 }
      case 3: return { x: 60 + activeDay * 36, y: 60, opacity: 1 }
      case 4: return { x: 130, y: 130, opacity: 1 }
      default: return { x: 8, y: 110, opacity: 0 }
    }
  })()

  return (
    <div className="relative h-44 w-full bg-surface border border-divider rounded-3xl p-5 overflow-hidden">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted">Dinner · from 4 PM</span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-primary bg-primary/10 px-2 py-0.5 rounded-full">
          Reserve
        </span>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-4">
        {days.map((d, idx) => (
          <div
            key={idx}
            className={`flex flex-col items-center justify-center h-9 rounded-xl text-xs font-medium transition-all duration-300 ${
              step >= 3 && idx === activeDay
                ? 'bg-primary text-deep scale-110 shadow-lg shadow-primary/30'
                : 'bg-deep text-ink/80 border border-divider'
            }`}
          >
            <span className="font-mono text-[9px] text-muted">{d}</span>
            <span className="font-display font-semibold text-sm">{idx + 12}</span>
          </div>
        ))}
      </div>

      <button
        className={`w-full py-2.5 rounded-2xl font-medium text-xs transition-all duration-300 ${
          step === 4 ? 'bg-accent text-ink scale-[1.02] shadow-md shadow-accent/30' : 'bg-deep border border-divider text-muted'
        }`}
      >
        {step >= 3 ? '✓ Table reserved · party of 2' : 'Choose a date'}
      </button>

      <div
        className="absolute pointer-events-none transition-all duration-500 ease-out"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
          opacity: cursorPos.opacity,
          transform: step === 3 ? 'scale(0.85)' : 'scale(1)',
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M5 3L19 12L12 13L9 20L5 3Z" fill="#F4EFE3" stroke="#0E0D0B" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------------
   Features Section
---------------------------------------------------------------- */
function Features() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 90%', once: true },
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.15,
      })
      gsap.from('.feature-heading > *', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 95%', once: true },
        y: 30, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08,
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const cards = [
    {
      eyebrow: '01 / The plate',
      heading: 'Signature mains',
      sub: 'Reimagined monthly',
      text: 'Porcini duck breast, a bleu-crusted strip, shrimp & scallop over apple-bacon risotto — the dishes our guests come back for, plated with intent.',
      Component: ChapterShuffler,
    },
    {
      eyebrow: '02 / The fire',
      heading: 'Cooked over flame',
      sub: 'Seared to order',
      text: 'Every cut is fired to temperature and rested before it reaches you. The char, the crust, the rest — small details that make a $60 steak worth it.',
      Component: SearEmbers,
    },
    {
      eyebrow: '03 / The table',
      heading: 'Reserve your evening',
      sub: 'Dine-in · doors at 4 PM',
      text: 'Book ahead for the full speakeasy experience — mellow jazz, candlelight, and a table held just for you. Takeout and delivery available too.',
      Component: ReservationScheduler,
    },
  ]

  return (
    <section id="menu" ref={sectionRef} className="relative py-28 sm:py-40 px-6 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="feature-heading max-w-3xl mb-16 sm:mb-24">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary">╱ Book 3 · Chapter 1</span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight">
            This month’s chapter.
            <span className="block font-serif italic font-medium gradient-text mt-1">A Bricco tribute.</span>
          </h2>
          <p className="text-muted text-lg mt-6 leading-relaxed">
            Chef Tig and mixologist Kayla revisit owner David Glenny’s Bricco favorites — the
            restaurant that started it all in downtown Akron back in 2003.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {cards.map((card, idx) => (
            <article
              key={idx}
              className="feature-card group relative bg-surface border border-divider rounded-5xl p-7 hover:border-primary/40 transition-colors duration-500 shadow-lg shadow-black/20 hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{card.eyebrow}</span>
                <ArrowUpRight
                  className="h-5 w-5 text-ink/30 group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
                  strokeWidth={1.8}
                />
              </div>

              <card.Component />

              <div className="mt-6">
                <h3 className="font-display font-bold text-2xl text-ink leading-tight">{card.heading}</h3>
                <p className="font-serif italic text-primary text-sm mt-1">{card.sub}</p>
                <p className="text-muted text-[15px] mt-4 leading-relaxed">{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   CountUp — animated counter (intersection observer)
---------------------------------------------------------------- */
function CountUp({ target, duration = 1800, decimals = 0 }) {
  const [count, setCount] = useState(0)
  const elemRef = useRef(null)
  const startedRef = useRef(false)

  useEffect(() => {
    const el = elemRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true
            const startTime = performance.now()
            const animate = (now) => {
              const elapsed = now - startTime
              const progress = Math.min(elapsed / duration, 1)
              const eased = 1 - Math.pow(1 - progress, 3)
              const val = target * eased
              setCount(decimals ? Number(val.toFixed(decimals)) : Math.floor(val))
              if (progress < 1) requestAnimationFrame(animate)
              else setCount(target)
            }
            requestAnimationFrame(animate)
          }
        })
      },
      { threshold: 0.35 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration, decimals])

  return <span ref={elemRef}>{decimals ? Number(count).toFixed(decimals) : count}</span>
}

/* ----------------------------------------------------------------
   Pillars — Three numbers behind Stirling
---------------------------------------------------------------- */
function Pillars() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const pillars = [
    {
      n: '01', title: 'Rating', target: 4.8, decimals: 1, suffix: '★', label: 'google rating',
      desc: 'A near-perfect score across food, cocktails, and that unmistakable speakeasy atmosphere.',
    },
    {
      n: '02', title: 'Reviews', target: 91, suffix: '+', label: 'guests, and counting',
      desc: 'Local guides and first-timers alike keep coming back for the room, the drinks, and the service.',
    },
    {
      n: '03', title: 'Heritage', target: 20, suffix: '+', label: 'years of hospitality',
      desc: 'From the first Bricco in 2003 to six restaurants and now Stirling — two decades of David Glenny’s craft.',
    },
  ]

  return (
    <section id="story" ref={ref} className="relative py-28 sm:py-40 px-6 sm:px-10 lg:px-16 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[44rem] rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 sm:mb-24 transition-all duration-1000 ease-out ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="max-w-2xl">
            <span className="inline-block font-mono text-xs uppercase tracking-[0.3em] text-primary mb-5">╱ The story</span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink leading-[1.05] tracking-tight">
              Two decades in
              <span className="block font-serif italic font-medium gradient-text">the making.</span>
            </h2>
          </div>
          <p className="text-muted text-lg leading-relaxed max-w-md lg:text-right">
            Owner David Glenny opened the first Bricco in 2003, built it to six locations, and sold
            in 2019. Stirling is the next chapter.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-divider rounded-5xl overflow-hidden border border-divider shadow-2xl shadow-black/40">
          {pillars.map((p, i) => (
            <article
              key={i}
              style={{ transitionDelay: visible ? `${i * 150}ms` : '0ms' }}
              className={`pillar-card relative bg-surface p-9 sm:p-12 group overflow-hidden transition-all duration-1000 ease-out ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <div className="flex items-center justify-between mb-10">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">{p.n} / {p.title}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-primary/40 group-hover:bg-primary group-hover:scale-150 transition-all duration-500" />
              </div>

              <div className="flex items-end gap-1 leading-none">
                <span className="font-display font-extrabold text-[6rem] sm:text-[8rem] md:text-[9rem] leading-[0.85] text-ink tabular-nums tracking-tight">
                  <CountUp target={p.target} duration={1800 + i * 200} decimals={p.decimals || 0} />
                </span>
                <span className="font-serif italic font-medium text-4xl sm:text-5xl md:text-6xl text-primary mb-3 sm:mb-4">
                  {p.suffix}
                </span>
              </div>

              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary mt-5">{p.label}</p>
              <p className="text-muted text-[15px] mt-6 leading-relaxed max-w-xs">{p.desc}</p>

              <div className="absolute bottom-0 left-9 right-9 sm:left-12 sm:right-12 h-px bg-divider overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-transparent via-primary to-transparent"
                  style={{ animation: `pillar-sweep 4s ease-in-out ${i * 0.4}s infinite` }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pillar-sweep {
          0%   { transform: translateX(-100%); }
          50%  { transform: translateX(100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  )
}

/* ----------------------------------------------------------------
   Protocol — The Evening (sticky stacking cards)
---------------------------------------------------------------- */
function Protocol() {
  const containerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card')
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return
        gsap.to(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top top+=100',
            endTrigger: cards[cards.length - 1],
            end: 'top top+=120',
            scrub: 1,
          },
          scale: 0.92,
          filter: 'blur(6px) saturate(0.7)',
          opacity: 0.5,
          ease: 'none',
        })
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  const steps = [
    {
      num: '01',
      title: 'Step Inside',
      tagline: 'Leave the day at the door.',
      text: 'A candlelit room, mellow jazz, and a perfect speakeasy aesthetic. Settle in with a cocktail from Kayla while the kitchen warms up your evening.',
      image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80',
      alt: 'Craft cocktail at a candlelit bar',
      meta: 'Act 1 / Arrive',
    },
    {
      num: '02',
      title: 'The Chapter',
      tagline: 'Told plate by plate.',
      text: 'Chef Tig sends out the month’s menu — small plates, a first and second course, then a main fired over flame. Every dish is a reimagined classic.',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
      alt: 'Seared steak plated for service',
      meta: 'Act 2 / The meal',
    },
    {
      num: '03',
      title: 'Linger',
      tagline: 'No rush, ever.',
      text: 'Finish with a French-pressed coffee and dessert. Stay for one more cocktail. The best evenings here aren’t measured by the clock.',
      image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1200&q=80',
      alt: 'Plated dessert',
      meta: 'Act 3 / The finish',
    },
  ]

  return (
    <section id="evening" ref={containerRef} className="relative px-4 sm:px-6 py-20">
      <div className="max-w-7xl mx-auto mb-16 px-2 sm:px-10">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary">╱ The evening</span>
        <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight max-w-3xl">
          Three acts.
          <span className="block font-serif italic font-medium gradient-text">One unforgettable night.</span>
        </h2>
      </div>

      <div className="space-y-8">
        {steps.map((step, idx) => (
          <article
            key={idx}
            className="protocol-card sticky top-24 sm:top-28 mx-auto max-w-6xl bg-gradient-to-br from-surface to-background border border-divider rounded-6xl overflow-hidden shadow-2xl shadow-black/50"
          >
            <div className="grid lg:grid-cols-5 gap-0 min-h-[60vh] lg:min-h-[70vh]">
              <div className="lg:col-span-3 p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted">{step.meta}</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                    Stirling
                  </span>
                </div>

                <div className="my-12">
                  <span className="font-display font-extrabold text-[7rem] sm:text-[10rem] leading-none text-primary/15 -mb-4 block">
                    {step.num}
                  </span>
                  <h3 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-ink leading-[1.02] tracking-tight">
                    {step.title}
                  </h3>
                  <p className="font-serif italic text-primary text-2xl sm:text-3xl mt-3">{step.tagline}</p>
                </div>

                <p className="text-muted text-base sm:text-lg leading-relaxed max-w-lg">{step.text}</p>
              </div>

              <div className="lg:col-span-2 relative overflow-hidden min-h-[300px] lg:min-h-full bg-deep">
                <img src={step.image} alt={step.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/70 via-transparent to-deep/20" />
                <div className="absolute top-5 left-5 flex items-center gap-2 bg-deep/80 backdrop-blur-sm border border-primary/20 rounded-full pl-3 pr-4 py-1.5 shadow-lg">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ink">Act {step.num}</span>
                </div>
                <div className="absolute bottom-4 right-4 font-mono text-[10px] uppercase tracking-widest text-ink/70">
                  {step.num} / Stirling
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Menu Highlights Grid (6 categories)
---------------------------------------------------------------- */
function ServicesGrid() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.svc-tile', {
        scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
        y: 30, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.06,
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative py-24 px-6 sm:px-10 lg:px-16 bg-deep text-ink overflow-hidden rounded-t-6xl border-t border-primary/10">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
      <div className="absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-14">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary">╱ The menu</span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl mt-4 leading-[1.05] tracking-tight">
              From bar to table,
              <span className="block font-serif italic font-medium gradient-text">under candlelight.</span>
            </h2>
          </div>
          <p className="text-muted max-w-md text-base leading-relaxed">
            Small plates, mains over flame, and craft cocktails. Dine-in, takeout, and delivery —
            around $100 per person.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-primary/10 rounded-4xl overflow-hidden">
          {SERVICES_FULL.map((svc, i) => {
            const Icon = svc.icon
            return (
              <div key={i} className="svc-tile group bg-deep p-7 sm:p-9 hover:bg-surface/60 transition-colors duration-500 relative">
                <div className="flex items-start justify-between mb-6">
                  <div className="h-12 w-12 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-500">
                    <Icon className="h-5 w-5 text-primary group-hover:text-deep" strokeWidth={2} />
                  </div>
                  <span className="font-mono text-[10px] text-ink/30 uppercase tracking-widest">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl mb-3">{svc.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{svc.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Reviews / Trust Signals
---------------------------------------------------------------- */
function TrustSignals() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const reviews = [
    {
      quote: 'The atmosphere was amazing — perfect speakeasy aesthetic and perfect mellow jazz. The cocktails were amazing; I’d recommend any of them.',
      name: 'Anthony Santos',
      meta: '10 reviews · 5 photos',
    },
    {
      quote: 'Gorgeous restaurant. Three drinks including the “surprise roulette” Casino Royale — all outstanding, with balanced, nuanced flavors.',
      name: 'Shelley Fulton',
      meta: 'Local Guide · 32 reviews',
    },
    {
      quote: 'A lovely dinner with friends. Drinks and food were delicious, and the staff was knowledgeable and accommodating of special dietary needs.',
      name: 'Kim DelMonico',
      meta: 'Local Guide · 204 reviews',
    },
  ]

  const badges = [
    { Icon: Award, title: '4.8 ★ · 91 reviews', text: 'Consistently rated among Akron’s standout fine-dining rooms.' },
    { Icon: Music, title: 'Speakeasy & jazz', text: 'A candlelit room and mellow jazz that guests can’t stop mentioning.' },
    { Icon: Martini, title: 'Cocktails by Kayla', text: 'Inventive, balanced drinks — including the “Casino Royale” roulette.' },
  ]

  return (
    <section id="reviews" ref={ref} className="relative py-16 sm:py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary">╱ What guests say</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-ink mt-3 tracking-tight">
            Worth the reservation.
          </h2>
          <div className="mt-4 flex items-center justify-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-primary text-primary" />
            ))}
            <span className="ml-2 font-mono text-sm text-muted">4.8 from 91 Google reviews</span>
          </div>
        </div>

        {/* Review quotes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {reviews.map((r, i) => (
            <div
              key={i}
              style={{ transitionDelay: visible ? `${i * 120}ms` : '0ms' }}
              className={`bg-surface border border-divider rounded-4xl p-6 shadow-lg shadow-black/20 transition-all duration-700 ease-out ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-ink/85 text-[15px] leading-relaxed font-serif italic">“{r.quote}”</p>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-primary">— {r.name}</p>
              <p className="font-mono text-[9px] uppercase tracking-widest text-muted mt-1">{r.meta}</p>
            </div>
          ))}
        </div>

        {/* Credibility badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {badges.map(({ Icon, title, text }, i) => (
            <div
              key={i}
              style={{ transitionDelay: visible ? `${(i + 3) * 120}ms` : '0ms' }}
              className={`bg-background border border-divider rounded-4xl p-6 hover:border-primary/40 transition-all duration-700 ease-out ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <Icon className="h-6 w-6 text-primary mb-3" strokeWidth={1.8} />
              <h3 className="font-display font-bold text-lg text-ink mb-1.5">{title}</h3>
              <p className="text-muted text-sm leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="#reserve"
            className="magnetic-btn inline-flex items-center gap-2 bg-primary text-deep font-semibold px-7 py-3.5 rounded-full shadow-xl shadow-primary/30"
          >
            Reserve a table
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Reservation / Contact
---------------------------------------------------------------- */
function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', party: '', date: '', time: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.phone) return
    setStatus('sending')
    setTimeout(() => setStatus('sent'), 1200)
  }

  return (
    <section id="reserve" className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left: heading + info */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary">╱ Reserve</span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight">
              Hold a table
              <span className="block font-serif italic font-medium gradient-text">by candlelight.</span>
            </h2>
            <p className="text-muted text-lg mt-6 leading-relaxed max-w-md">
              Send your details and we’ll confirm your reservation. For same-day or large parties, a
              quick phone call is the fastest way to book.
            </p>

            <div className="mt-10 space-y-4">
              <a href={`tel:${PHONE_TEL}`} className="lift-on-hover flex items-center gap-4 group">
                <span className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary transition">
                  <Phone className="h-5 w-5 text-primary group-hover:text-deep" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">Call to reserve</span>
                  <span className="font-display font-semibold text-ink text-lg">{PHONE_DISPLAY}</span>
                </span>
              </a>

              <div className="flex items-center gap-4">
                <span className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-primary" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">Find us</span>
                  <span className="font-display font-semibold text-ink text-lg">{ADDRESS}</span>
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-primary" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">Hours</span>
                  <span className="font-display font-semibold text-ink text-lg">Dinner · doors open 4 PM</span>
                </span>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-2">
              {['Dine-in', 'Takeout', 'Delivery', 'Retail Wine Mon–Tue'].map((tag) => (
                <span key={tag} className="font-mono text-[10px] uppercase tracking-widest text-primary bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="bg-surface border border-divider rounded-5xl p-7 sm:p-10 shadow-2xl shadow-black/40">
              {status !== 'sent' ? (
                <>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Name" required value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
                    <Field label="Email" type="email" required value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
                    <Field label="Phone" type="tel" required value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
                    <Field label="Party size" value={form.party} onChange={(v) => setForm({ ...form, party: v })} />
                    <Field label="Date" type="date" value={form.date} onChange={(v) => setForm({ ...form, date: v })} />
                    <Field label="Time" type="time" value={form.time} onChange={(v) => setForm({ ...form, time: v })} />
                  </div>

                  <div className="mt-5">
                    <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">
                      Notes / occasion
                    </label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={4}
                      placeholder="Anniversary, dietary needs, seating preference, a special cocktail request..."
                      className="w-full bg-deep border border-divider rounded-2xl px-4 py-3.5 text-ink placeholder-muted/60 focus:border-primary focus:ring-4 focus:ring-primary/15 outline-none transition resize-none font-body"
                    />
                  </div>

                  <div className="mt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <p className="text-xs text-muted">We’ll confirm by phone or email. Fields with * are required.</p>
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="magnetic-btn inline-flex items-center gap-2 bg-primary text-deep font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-primary/30 disabled:opacity-50"
                    >
                      {status === 'sending' ? 'Sending...' : 'Request reservation'}
                      <Calendar className="h-4 w-4" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="h-16 w-16 mx-auto rounded-full bg-primary/15 flex items-center justify-center mb-6">
                    <CheckCircle2 className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-ink mb-3">Reservation requested</h3>
                  <p className="text-muted max-w-md mx-auto">
                    Thank you — we’ll be in touch shortly to confirm your table. We can’t wait to host you at Stirling.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({ label, type = 'text', required, value, onChange }) {
  return (
    <div>
      <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">
        {label} {required && '*'}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-deep border border-divider rounded-2xl px-4 py-3.5 text-ink placeholder-muted/60 focus:border-primary focus:ring-4 focus:ring-primary/15 outline-none transition font-body [color-scheme:dark]"
      />
    </div>
  )
}

/* ----------------------------------------------------------------
   Footer
---------------------------------------------------------------- */
function Footer() {
  return (
    <footer className="relative bg-deep text-ink rounded-t-6xl mt-12 overflow-hidden border-t border-primary/10">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[40rem] rounded-full bg-primary/15 blur-3xl" />

      <div className="relative px-6 sm:px-10 lg:px-16 pt-20 pb-10 max-w-7xl mx-auto">
        <div className="border-b border-white/10 pb-12 mb-12">
          <h2 className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl leading-[0.92] tracking-tight">
            A new chapter,
            <span className="font-serif italic font-medium gradient-text block">every month.</span>
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mt-8 gap-6">
            <p className="text-muted max-w-md">
              Stirling — a candlelit speakeasy and fine-dining room in Akron, Ohio. Craft cocktails,
              mellow jazz, and a menu reimagined every month.
            </p>
            <a href="#reserve" className="magnetic-btn inline-flex items-center gap-2 bg-primary text-deep font-semibold px-7 py-3.5 rounded-full self-start sm:self-auto">
              Reserve a Table
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="h-9 w-9 rounded-full border border-primary/50 bg-deep flex items-center justify-center">
                <span className="font-serif italic font-semibold text-primary text-lg leading-none">S</span>
              </span>
              <span className="font-display font-bold text-lg tracking-[0.18em] uppercase">Stirling</span>
            </div>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              Fine dining and craft cocktails from restaurateur David Glenny — two decades of Akron
              hospitality, reimagined.
            </p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted/60 mt-6">
              Dinner · doors open 4 PM
            </p>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mb-4">Menu</p>
            <ul className="space-y-2.5">
              {SERVICES_FULL.slice(0, 4).map((s, i) => (
                <li key={i}>
                  <a href="#menu" className="text-muted hover:text-primary transition text-sm">{s.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mb-4">Stirling</p>
            <ul className="space-y-2.5">
              <li><a href="#story" className="text-muted hover:text-primary transition text-sm">The Story</a></li>
              <li><a href="#evening" className="text-muted hover:text-primary transition text-sm">The Evening</a></li>
              <li><a href="#reviews" className="text-muted hover:text-primary transition text-sm">Reviews</a></li>
              <li><a href="#reserve" className="text-muted hover:text-primary transition text-sm">Reserve</a></li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mb-4">Contact</p>
            <ul className="space-y-2.5">
              <li><a href={`tel:${PHONE_TEL}`} className="text-muted hover:text-primary transition text-sm">{PHONE_DISPLAY}</a></li>
              <li className="text-muted text-sm">1288 Weathervane Ln</li>
              <li className="text-muted text-sm">Akron, OH 44313</li>
              <li><a href="https://stirlingakron.com" target="_blank" rel="noreferrer" className="text-muted hover:text-primary transition text-sm">stirlingakron.com</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-primary animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
              Now Serving · Book 3 · Chapter 1
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-muted text-xs font-mono">
            <Link to="/privacy" className="hover:text-primary transition">Privacy</Link>
            <Link to="/terms" className="hover:text-primary transition">Terms</Link>
            <span>© 2026 Stirling</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ----------------------------------------------------------------
   App
---------------------------------------------------------------- */
export default function App() {
  useEffect(() => {
    const t1 = setTimeout(() => ScrollTrigger.refresh(), 200)
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 1000)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  return (
    <div className="relative">
      <div className="noise-overlay" />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Pillars />
        <Protocol />
        <ServicesGrid />
        <TrustSignals />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}
