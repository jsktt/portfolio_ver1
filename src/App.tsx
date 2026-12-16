import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import AsciiOcean from './ascii-sharks/AsciiOcean'
import { COPY, FIXED as F, type Lang } from './content'

type Route = 'home' | 'writings' | 'projects'

const GITHUB_URL = 'https://github.com/jsktt'
/** Must match the opacity and height transitions in index.css. */
const FADE_MS = 220

/** Tiny hash router: #/writings, #/projects, anything else is home. */
function routeFromHash(): Route {
  const h = window.location.hash.replace(/^#\/?/, '')
  return h === 'writings' || h === 'projects' ? h : 'home'
}

function useRoute(): Route {
  const [route, setRoute] = useState<Route>(routeFromHash)
  useEffect(() => {
    const onChange = () => setRoute(routeFromHash())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

function initialLang(): Lang {
  const saved = localStorage.getItem('lang')
  if (saved === 'en' || saved === 'kr') return saved
  return navigator.language.toLowerCase().startsWith('ko') ? 'kr' : 'en'
}

/** Only the name, bio text and prev. entries carry the `swap` class, so only they fade on a language change. */
function Home({ lang, fading }: { lang: Lang; fading: boolean }) {
  const t = COPY[lang]
  const swap = `swap${fading ? ' out' : ''}`
  return (
    <>
      <h1 className={`name ${swap}`}>{t.name}</h1>
      <p className="role">
        {F.roleTitle} @ <span className="company">{F.company}</span>
      </p>

      <nav className="links" aria-label="Links">
        <a className="pill" href="#/writings">{F.links.writings}</a>
        <a className="pill" href="#/projects">{F.links.projects}</a>
        <a className="pill" href={GITHUB_URL} target="_blank" rel="noreferrer">{F.links.github}</a>
      </nav>

      <h2 className="label">{F.bioLabel}</h2>
      <p className={`body ${swap}`}>{t.bio}</p>

      <h2 className="label">{F.prevLabel}</h2>
      <ul className={`jobs ${swap}`}>
        {t.prev.map((job) => (
          <li key={`${job.company}-${job.role}`}>
            <div className="job-title">
              {job.role} @ {job.company}
            </div>
            <p className="job-desc">{job.desc}</p>
          </li>
        ))}
      </ul>
    </>
  )
}

function ComingSoon({ title }: { title: string }) {
  return (
    <>
      <h1 className="name">{title}</h1>
      <p className="body">{F.comingSoon}</p>
      <a className="back" href="#/">{F.back}</a>
    </>
  )
}

function App() {
  const route = useRoute()
  const [lang, setLang] = useState<Lang>(initialLang)
  const [fading, setFading] = useState(false)
  const panelRef = useRef<HTMLElement>(null)
  const fromHeight = useRef<number | null>(null)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    document.documentElement.lang = lang === 'kr' ? 'ko' : 'en'
    localStorage.setItem('lang', lang)
  }, [lang])

  // Fade out, swap the text, then resize the panel to the new height while fading back in.
  const switchTo = useCallback(
    (next: Lang) => {
      if (next === lang || fading) return
      const el = panelRef.current
      if (!el) return setLang(next)
      fromHeight.current = el.offsetHeight
      el.style.height = `${fromHeight.current}px`
      setFading(true)
      timer.current = window.setTimeout(() => setLang(next), FADE_MS)
    },
    [lang, fading],
  )

  useEffect(() => () => window.clearTimeout(timer.current), [])

  useLayoutEffect(() => {
    const el = panelRef.current
    const from = fromHeight.current
    if (!el || from === null) return
    fromHeight.current = null
    el.style.height = 'auto'
    const to = el.offsetHeight
    el.style.height = `${from}px`
    void el.offsetHeight // commit the start height so the transition runs
    el.style.height = `${to}px`
    setFading(false)
    const done = window.setTimeout(() => (el.style.height = ''), FADE_MS + 40)
    return () => window.clearTimeout(done)
  }, [lang])

  return (
    <>
      <AsciiOcean />
      <main className="stage">
        <section className="content" ref={panelRef}>
          {route === 'home' && (
            <div className="lang" role="group" aria-label="Language">
              <button type="button" className={lang === 'en' ? 'on' : ''} aria-pressed={lang === 'en'} onClick={() => switchTo('en')}>EN</button>
              <span aria-hidden="true">/</span>
              <button type="button" className={lang === 'kr' ? 'on' : ''} aria-pressed={lang === 'kr'} onClick={() => switchTo('kr')}>KR</button>
            </div>
          )}
          {route === 'home' && <Home lang={lang} fading={fading} />}
          {route === 'writings' && <ComingSoon title={F.links.writings} />}
          {route === 'projects' && <ComingSoon title={F.links.projects} />}
        </section>
      </main>
    </>
  )
}

export default App
