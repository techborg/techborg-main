import { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, ChevronDown, Menu, Search, X } from 'lucide-react'
import { navigation, organizations } from '../data/site'
import { features } from '../data/features'
import { products } from '../data/products'

const destinations = [
  ...Object.entries(navigation).map(([id, name]) => [name, `/#${id}`]),
  ...organizations.map(({ name, id }) => [name, `/#${id}`]),
  ...features.map(({ title, id }) => [title, `/features/${id}`]),
  ...products.filter((p) => p.id !== 'os').map(({ name }) => [name, '/#products']),
  ['The Last Monsoon Lantern', '/#studios'],
  ['Privacy Policy', '/privacy'],
  ['Terms of Service', '/terms'],
]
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
  const matches = destinations.filter(([name]) =>
    name.toLowerCase().includes(query.trim().toLowerCase()),
  )
  useEffect(() => {
    function update() {
      const sections = document.querySelectorAll('main [id], footer[id]')
      const current = Array.from(sections)
        .filter((el) => el.getBoundingClientRect().top < 150)
        .pop()
      setActive(
        window.scrollY > 0 &&
          window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
          ? 'contact'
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
        <div className="row">
          <Search />
          <input
            type="search"
            aria-label="Search Techborg"
            placeholder="Search Techborg"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button aria-label="Close search" onClick={close}>
            <X />
          </button>
        </div>
        <div className="results">
          {matches.map(([name, to]) => (
            <Link key={name} onClick={close} to={to}>
              {name}
              <ArrowUpRight size={16} />
            </Link>
          ))}
          {!matches.length && <p role="status">No results. Try a product or organization name.</p>}
        </div>
      </dialog>
    </header>
  )
}
