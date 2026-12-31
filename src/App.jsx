import { useEffect, useRef, useState } from 'react'
import { contacts, projects, skills } from './data.js'

const links = ['Home', 'About', 'Projects', 'Contact']
const wrap = 'mx-auto max-w-5xl px-5'
const btn = 'inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition'
const primary = `${btn} bg-accent text-bg hover:bg-sky-300`
const secondary = `${btn} border border-white/20 hover:border-accent hover:text-accent`

const icons = {
  github: 'M9 19c-5 1.500-5-2.500-7-3m14 6v-3.900a3.400 3.400 0 0 0-.9-2.600c3.100-.4 6.400-1.500 6.400-7A5.400 5.400 0 0 0 20 4.800 5 5 0 0 0 19.900 1S18.700.6 16 2.500a13.400 13.400 0 0 0-7 0C6.300.6 5.100 1 5.100 1A5 5 0 0 0 5 4.800a5.400 5.400 0 0 0-1.500 3.700c0 5.400 3.300 6.600 6.400 7a3.400 3.400 0 0 0-.9 2.600V22',
  linkedin: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  send: 'M22 2 11 13M22 2l-7 20-4-9-9-4z',
}

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  )
}

function Section({ id, title, children }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { rootMargin: '0px 0px -60px 0px' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} id={id} aria-labelledby={`${id}-title`}
      className={`${wrap} py-16 motion-safe:transition motion-safe:duration-700 sm:py-24 ${visible ? '' : 'motion-safe:translate-y-6 motion-safe:opacity-0'}`}>
      <h2 id={`${id}-title`} className="mb-8 text-3xl font-bold tracking-tight">{title}</h2>
      {children}
    </section>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-bg/90 backdrop-blur">
      <nav aria-label="Main" className={`${wrap} flex h-16 items-center justify-between`}>
        <a href="#home" className="font-display text-xl font-bold">Anna</a>
        <button type="button" className="p-2 md:hidden" onClick={() => setOpen(!open)}
          aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          <svg viewBox="0 0 24 24" className="size-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={open ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} />
          </svg>
        </button>
        <ul id="menu" className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-16 flex-col border-b border-white/10 bg-bg p-4 md:static md:flex md:flex-row md:gap-8 md:border-0 md:bg-transparent md:p-0`}>
          {links.map((link) => (
            <li key={link}>
              <a href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}
                className="block py-2 text-sm text-muted transition hover:text-accent">{link}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

function Action({ href, label, project, className }) {
  if (!href) {
    return <span aria-disabled="true" title="Link coming soon" className={`${btn} flex-1 cursor-not-allowed border border-white/10 text-muted`}>{label}</span>
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={`${label}: ${project}`} className={`${className} flex-1`}>{label}</a>
  )
}

function ProjectCard({ project }) {
  const { title, description, tags, image, demo, github, featured, soon } = project
  const [broken, setBroken] = useState(false)

  return (
    <article className={`group flex flex-col overflow-hidden rounded-2xl border bg-surface/60 transition duration-300 hover:border-accent/60 hover:shadow-[0_0_32px_-8px_rgb(56_189_248/0.45)] ${featured ? 'border-accent/40 md:col-span-2 lg:flex-row' : 'border-white/10'} ${soon ? 'border-dashed' : ''}`}>
      <div className={`aspect-video shrink-0 self-stretch bg-surface ${featured ? 'lg:w-3/5 lg:self-center' : ''}`}>
        {broken ? (
          <div className="grid size-full place-items-center text-sm text-muted">{soon ? 'In progress' : 'Screenshot coming soon'}</div>
        ) : (
          <img src={image} alt={`Screenshot of ${title}`} loading="lazy" onError={() => setBroken(true)} className="size-full object-cover" />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        {(featured || soon) && (
          <p className="self-start rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
            {featured ? 'Featured project' : 'Coming soon'}
          </p>
        )}
        <h3 className={`font-bold ${featured ? 'text-2xl' : 'text-xl'}`}>{title}</h3>
        <p className="text-sm leading-relaxed text-muted">{description}</p>
        <ul aria-label="Technologies" className="flex flex-wrap gap-2">
          {tags.map((tag) => <li key={tag} className="rounded-md border border-white/10 px-2 py-1 text-xs">{tag}</li>)}
        </ul>
        <div className="mt-auto flex gap-3 pt-2">
          <Action href={demo} label="Live Demo" project={title} className={primary} />
          <Action href={github} label="GitHub" project={title} className={secondary} />
        </div>
      </div>
    </article>
  )
}

export default function App() {
  const [filter, setFilter] = useState('All')
  const shown = projects.filter((p) => filter === 'All' || p.type === filter)

  return (
    <>
      <a href="#main" className="sr-only z-30 rounded bg-accent p-2 text-bg focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to content</a>
      <Navbar />
      <main id="main">
        <section id="home" className="relative overflow-hidden">
          <div className="circuit absolute inset-0" aria-hidden="true" />
          <div className={`${wrap} relative flex min-h-[75svh] flex-col items-start justify-center py-20`}>
            <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">Hi, I'm Anna</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              Frontend Developer building responsive web apps with React, JavaScript &amp; real-world hardware integrations.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className={primary}>View Projects</a>
              <a href="#contact" className={secondary}>Contact Me</a>
            </div>
          </div>
        </section>

        <Section id="about" title="About">
          <p className="max-w-2xl text-lg leading-relaxed text-muted">
            I’m a third-year student at the Faculty of Radio Physics, Electronics and Computer Systems, Taras Shevchenko National University of Kyiv. I focus on frontend development and I’m gradually moving toward fullstack. I’m looking for my first Junior Frontend Developer role.
          </p>
        </Section>

        <Section id="skills" title="Skills">
          <div className="grid gap-8 md:grid-cols-2">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group}>
                <h3 className="mb-4 text-lg font-medium">{group}</h3>
                <ul className="flex flex-wrap gap-2">
                  {items.map((item) => <li key={item} className="rounded-full border border-white/10 bg-surface px-4 py-1.5 text-sm">{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
            {['All', 'React', 'Vanilla JS'].map((name) => (
              <button key={name} type="button" onClick={() => setFilter(name)} aria-pressed={filter === name}
                className={filter === name ? primary : secondary}>{name}</button>
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {shown.map((p) => <ProjectCard key={p.title} project={p} />)}
          </div>
        </Section>

        <Section id="contact" title="Let’s work together">
          <p className="mb-8 max-w-xl text-muted">Hiring a junior frontend developer or have a project in mind? Send me a message.</p>
          <ul className="flex flex-wrap gap-3">
            {contacts.map(({ name, icon, href }) => (
              <li key={name}>
                <a href={href} className={`${secondary} gap-2`} {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>
                  <Icon name={icon} />{name}
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>
      <footer className="border-t border-white/10 py-6 text-center text-sm text-muted">© {new Date().getFullYear()} Anna</footer>
    </>
  )
}
