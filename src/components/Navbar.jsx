import { useState, useRef, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowUpRight, ChevronDown, Menu, Search, X } from 'lucide-react'
import { developerLinks, navigation, organizations } from '../data/site'
import { features } from '../data/features'
import { products } from '../data/products'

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
  ...products.filter((p) => p.id !== 'os').map(({ name }) => [name, '/#products']),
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
  return (
    <Link className="brand" to="/#home">
      <img width="44" height="40" src="/mark.svg" alt="" />
      TECHBORG
    </Link>
  )
}
export default function Navbar() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const { pathname, hash } = useLocation()
  const search = useRef(null),
    drawer = useRef(null),
    group = useRef(null)
  const navigate = useNavigate()
  const matches = searchSite(query)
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
    Object.entries(navigation).map(([id, label]) => {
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
          <Link className="btn primary" to="/#contact">
            Get in Touch <ArrowUpRight size={17} />
          </Link>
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
            : 'No results. Try a product or organization name.'}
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
