import { useState, useRef, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowUpRight, ChevronDown, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { developerLinks, navigation, organizations } from '../data/site'
import { features } from '../data/features'
import { useTheme } from '../hooks/useTheme'

const keywords = {
  about: 'leadership mission vision roots India',
  careers: 'jobs internships developer community partnerships',
  'open-source': 'Forgejo GitHub repositories code contribute contributions issues bugs pull requests releases version control',
  newsroom: 'news announcements media press updates',
  research: 'distributed computing autonomous systems digital media innovation',
  contact: 'email mail enquiries get in touch',
  studios: 'original movies series productions',
  games: '2D 3D PC mobile console gaming',
}
const destinations = [
  ...Object.entries(navigation).map(([id, name]) => [name, `/#${id}`, keywords[id]]),
  ...organizations.map(({ name, id, description }) => [
    name,
    `/#${id}`,
    [description, keywords[id]].join(' '),
  ]),
  ...features.map(({ title, id, details, summary }) => [
    title,
    `/features/${id}`,
    [id, summary, ...details].join(' '),
  ]),
  ['The Last Monsoon Lantern', '/#studios'],
  ...developerLinks,
  ['Privacy Policy', '/privacy'],
  ['Terms of Service', '/terms'],
]
function searchSite(query) {
  const words = query.toLowerCase().match(/[\p{L}\p{N}]+/gu)
  if (!words) return destinations
  const titles = []
  const related = []
  for (const item of destinations) {
    const [name, , terms = ''] = item
    const title = name.toLowerCase().split(/\W+/)
    const text = title.concat(terms.toLowerCase().split(/\W+/))
    const matches = (tokens) => words.every((word) => tokens.some((token) => token.startsWith(word)))
    if (matches(title)) titles.push(item)
    else if (matches(text)) related.push(item)
  }
  return [...titles, ...related]
}
export function Brand() {
  const theme = useTheme()
  return (
    <Link className="brand" to="/#home">
      <img className="parent-mark" src={`/brand/Techborg-Icon-${theme}.svg`} width="72" height="72" alt="" />
      <span>TECHBORG</span>
    </Link>
  )
}
export default function Navbar() {
  const [query, setQuery] = useState('')
  const [theme, setTheme] = useState('light')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const { pathname, hash } = useLocation()
  const search = useRef(null),
    drawer = useRef(null),
    group = useRef(null)
  const navigate = useNavigate()
  const matches = searchSite(query)
  useEffect(() => {
    const saved = localStorage.getItem('techborg-theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const initial = saved || (prefersDark ? 'dark' : 'light')
    setTheme(initial)
    document.documentElement.setAttribute('data-theme', initial)
    document.querySelector('meta[name="theme-color"]').content = initial === 'dark' ? '#03080f' : '#0b0f19'
  }, [])
  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    document.querySelector('meta[name="theme-color"]').content = next === 'dark' ? '#03080f' : '#0b0f19'
    localStorage.setItem('techborg-theme', next)
  }
  useEffect(() => {
    function update() {
      const sections = document.querySelectorAll('main [id], footer[id]')
      const current = Array.from(sections)
        .filter((el) => el.getBoundingClientRect().top < 150)
        .pop()
      setActive(
        window.scrollY > 0 &&
          window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
          ? hash === '#careers' && current?.id === 'careers'
            ? 'careers'
            : 'contact'
          : current?.id || 'home',
      )
    }
    function outside(e) {
      if (!group.current?.contains(e.target)) setOpen(false)
    }
    update()
    window.addEventListener('scroll', update)
    document.addEventListener('pointerdown', outside)
    return () => {
      window.removeEventListener('scroll', update)
      document.removeEventListener('pointerdown', outside)
    }
  }, [pathname, hash])
  function close() {
    setOpen(false)
    drawer.current.close()
    search.current.close()
  }
  const links = (mobile = false) =>
    Object.entries(navigation)
      .filter(([id]) => id !== 'research' && id !== 'open-source')
      .map(([id, label]) => {
      const selected =
        pathname === '/' &&
        (active === id || (id === 'organizations' && organizations.some((o) => o.id === active)))
      const link = (
        <Link key={id} onClick={close} aria-current={selected ? 'location' : undefined} to={`/#${id}`}>
          {label}
        </Link>
      )
      if (id !== 'organizations') return link
      const items = organizations.map((o) => (
        <Link onClick={close} key={o.id} to={`/#${o.id}`}>
          {o.name}
        </Link>
      ))
      if (mobile)
        return (
          <div key={id}>
            {link}
            <div className="sub">{items}</div>
          </div>
        )
      return (
        <div
          key={id}
          className="group"
          ref={group}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setOpen(false)
              group.current.querySelector('button').focus()
            }
          }}
        >
          <button
            aria-expanded={open}
            className={selected ? 'active' : ''}
            onClick={() => setOpen(!open)}
          >
            {label}
            <ChevronDown size={14} />
          </button>
          {open && <div className="dropdown">{items}</div>}
        </div>
      )
    })
  return (
    <header>
      <div className="bar wrap">
        <Brand />
        <nav aria-label="Main">{links()}</nav>
        <div className="tools">
          <button
            aria-label="Search site"
            onClick={() => {
              setQuery('')
              search.current.showModal()
              search.current.querySelector('input').focus()
            }}
          >
            <Search size={21} />
          </button>
          <Link className="btn" to="/#contact">
            Get in touch <ArrowUpRight size={17} />
          </Link>
          <button
            aria-label="Toggle dark mode"
            onClick={toggleTheme}
            title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button
            className="menu"
            aria-label="Open navigation"
            onClick={() => drawer.current.showModal()}
          >
            <Menu />
          </button>
        </div>
      </div>
      <dialog ref={drawer} aria-label="Mobile navigation" className="drawer">
        <button className="close" aria-label="Close navigation" onClick={close}>
          <X />
        </button>
        <nav aria-label="Mobile">{links(true)}</nav>
      </dialog>
      <dialog ref={search} aria-label="Site search" className="search">
        <form
          className="row"
          role="search"
          onSubmit={(event) => {
            event.preventDefault()
            if (!query.trim() || !matches.length) return
            close()
            const to = matches[0][1]
            if (/^https?:\/\//i.test(to)) window.location.assign(to)
            else navigate(to)
          }}
        >
          <Search />
          <input
            type="search"
            aria-label="Search Techborg"
            placeholder="Search Techborg"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              search.current.querySelector('.results').scrollTop = 0
            }}
          />
          <button type="button" aria-label="Close search" onClick={close}>
            <X />
          </button>
        </form>
        <p role="status" className="search-summary">
          {matches.length
            ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'}`
            : 'No results. Try a product or organisation name.'}
        </p>
        <div className="results">
          {matches.map(([name, to]) => (
            <Link key={name} onClick={close} to={to}>
              {name}
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </div>
      </dialog>
    </header>
  )
}
