import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import personalPhoto from '../assets/personalPhoto.jpg'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const navigation = [
  { href: '#about', label: 'About' },
  { href: '#interests', label: 'Interests' },
  { href: '#contact', label: 'Contact' },
]

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div>
      <header className="site-shell topbar">
        <a className="wordmark" href="#top" aria-label="Back to the top">
          adriaan <em>/ dimate</em>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>

        {menuOpen ? (
          <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>
        ) : null}
      </header>

      <main id="top">
        <Hero />
        <RuleStrip />
        <About />
        <Interests />
        <Contact />
      </main>

      <footer className="site-shell footer">
        <p>Adriaan M. Dimate · Olongapo City, Zambales</p>
      </footer>

      <RevealObserver />
    </div>
  )
}

function Hero() {
  return (
    <section className="site-shell hero" aria-labelledby="hero-title">
      <div className="hero-copy reveal-wrap">
        <span className="hero-index">01 / 04</span>
        <p className="eyebrow">Personal page · 2026</p>
        <h1 id="hero-title" className="display-serif misregistered">
          A person in progress.
        </h1>
        <p className="hero-lede">
          I&apos;m Adriaan — an <strong>aspiring airline pilot</strong> and{' '}
          <strong>software engineer</strong> based in Olongapo City, Zambales.
        </p>
        <div className="hero-actions">
          <a className="button-link" href="#about">
            Read the short version <ArrowUpRight size={16} />
          </a>
          <a
            className="button-link secondary"
            href="https://adriaansportfolio.netlify.app/"
            target="_blank"
            rel="noreferrer"
          >
            Engineering site <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

      <div className="portrait-wrap reveal-wrap">
        <div className="portrait-card">
          <img src={personalPhoto} alt="Adriaan M. Dimate smiling outdoors" />
          <div className="portrait-caption">
            <span>Personal archive / portrait</span>
            <span>01</span>
          </div>
        </div>
        <p className="margin-note">Two things can be true at once: I like clear systems and open skies.</p>
      </div>
    </section>
  )
}

function RuleStrip() {
  return (
    <div className="rule-strip">
      <div className="site-shell rule-strip-inner">
        <p className="rule-item">Based in<br />Olongapo City, Zambales</p>
        <p className="rule-item">Working across<br />software · aviation · faith</p>
        <p className="rule-item">Open to a good<br />conversation</p>
      </div>
    </div>
  )
}

function About() {
  return (
    <section id="about" className="site-shell section" aria-labelledby="about-title">
      <div className="section-heading reveal-wrap">
        <span className="section-kicker">02 / About</span>
        <h2 id="about-title" className="display-serif">The short version.</h2>
      </div>

      <div className="about-grid">
        <div className="about-copy reveal-wrap">
          <p>
            I&apos;m interested in the overlap between <span className="highlight">careful work</span>,{' '}
            <span className="highlight">useful software</span>, and the discipline of learning to fly.
          </p>
          <p>
            Autism shapes how I notice systems, details, and the places where tools can be made kinder.
            My faith keeps the work pointed somewhere beyond the work itself.
          </p>
          <div className="manifesto">
            Build with precision. Stay teachable. Make room for people.
          </div>
        </div>

        <dl className="facts reveal-wrap">
          <div className="fact">
            <dt>Born</dt>
            <dd>26 September 2004</dd>
          </div>
          <div className="fact">
            <dt>Based</dt>
            <dd>Olongapo City, Zambales</dd>
          </div>
          <div className="fact">
            <dt>Status</dt>
            <dd>Engaged</dd>
          </div>
          <div className="fact">
            <dt>Faith</dt>
            <dd>Born Again Christian</dd>
          </div>
          <div className="fact">
            <dt>Learning</dt>
            <dd>Student pilot</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

const interests = [
  {
    number: '01',
    title: 'Software',
    body: 'Programming, quality assurance, and the unglamorous details that make a product dependable.',
    href: 'https://adriaansportfolio.netlify.app/',
    label: 'Open engineering site',
  },
  {
    number: '02',
    title: 'Aviation',
    body: 'Working toward the cockpit, one lesson, checklist, and careful decision at a time.',
  },
  {
    number: '03',
    title: 'Faith & music',
    body: 'Church media, devotions, gospel music, and the quiet work of staying grounded.',
    href: 'https://adriaansdevotions.netlify.app/',
    label: 'Read the devotions site',
  },
]

function Interests() {
  return (
    <section id="interests" className="site-shell section" aria-labelledby="interests-title">
      <div className="section-heading reveal-wrap">
        <span className="section-kicker">03 / Interests</span>
        <h2 id="interests-title" className="display-serif">What holds my attention.</h2>
      </div>

      <div className="interest-grid">
        {interests.map((interest) => (
          <article key={interest.number} className="interest-card reveal-wrap">
            <div>
              <span className="interest-number">{interest.number}</span>
              <h3>{interest.title}</h3>
              <p>{interest.body}</p>
            </div>
            {interest.href ? (
              <a
                className="card-link"
                href={interest.href}
                target="_blank"
                rel="noreferrer"
              >
                {interest.label} <ArrowUpRight size={15} />
              </a>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="site-shell section contact-section" aria-labelledby="contact-title">
      <div className="contact-grid">
        <div className="reveal-wrap">
          <span className="section-kicker">04 / Contact</span>
          <h2 id="contact-title" className="display-serif contact-heading misregistered">
            Say hello.
          </h2>
          <p className="contact-copy">
            If you want to talk software, aviation, faith, or music, use the channel that suits you.
          </p>
        </div>

        <div className="contact-list reveal-wrap">
          <a className="contact-link" href="mailto:aadimate55@gmail.com">
            <span><Mail size={17} /> aadimate55@gmail.com</span>
            <ArrowUpRight size={17} />
          </a>
          <a className="contact-link" href="tel:+639430654178">
            <span><Phone size={17} /> +63 943 065 4178</span>
            <ArrowUpRight size={17} />
          </a>
          <a
            className="contact-link"
            href="https://open.spotify.com/user/31kuops4bkgxnoltca7ksgtfyxgu?si=bb4f4f0cf156416a"
            target="_blank"
            rel="noreferrer"
          >
            <span><MapPin size={17} /> Music on Spotify</span>
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  )
}

function RevealObserver() {
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.reveal-wrap')
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observerRef.current?.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    elements.forEach((element) => {
      element.classList.add('reveal')
      observerRef.current?.observe(element)
    })

    return () => observerRef.current?.disconnect()
  }, [])

  return null
}
