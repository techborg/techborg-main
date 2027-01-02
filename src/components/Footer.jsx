import { Link } from 'react-router-dom'
import { Brand } from './Navbar'
import { organizations, email, forge, github } from '../data/site'
import { products } from '../data/products'
import { ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="band" id="contact">
      <div className="wrap">
        <div className="foot">
          <div>
            <Brand />
            <p>Engineering the Future</p>
            <h2>Get in touch</h2>
            <a href={'mailto:' + email} className="textlink">
              {email} <ArrowUpRight size={16} />
            </a>
          </div>
          <div>
            <h3>Organisations</h3>
            {organizations.map((o) => (
              <Link key={o.id} to={'/#' + o.id}>
                {o.name}
              </Link>
            ))}
          </div>
          <div>
            <h3>Products</h3>
            {products.map((p) =>
              p.url ? (
                <a key={p.id} href={p.url}>
                  {p.name} ↗
                </a>
              ) : (
                <Link key={p.id} to={'/features/' + p.id}>
                  {p.name}
                </Link>
              ),
            )}
          </div>
          <div>
            <h3>Company</h3>
            <Link to="/#about">About</Link>
            <Link to="/#careers">Careers</Link>
            <Link to="/#newsroom">Newsroom</Link>
          </div>
          <div>
            <h3>Developers</h3>
            <Link to="/#open-source">Open Source</Link>
            <a href={forge}>Techborg Forge ↗</a>
            <a href={`${forge}/?discover=dashboard#contribute`}>Contributor dashboard ↗</a>
            <a href={`${forge}/assets/contribute/developers.html?v=3`}>Developer portal ↗</a>
            <a href={github}>GitHub ↗</a>
            <Link to="/#research">Research</Link>
            <Link to="/#labs">Technology divisions</Link>
          </div>
        </div>
        <div className="legal">
          <a href="https://www.facebook.com/techborgfb">Facebook ↗</a>
          <a href="https://www.instagram.com/techborg.in/">Instagram ↗</a>
          <a href="https://x.com/tech_borg">X ↗</a>
          <a href="https://www.youtube.com/@techborg">YouTube ↗</a>
          <a href="https://telegram.me/techborgchannel">Telegram ↗</a>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} Techborg</span>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
        </div>
      </div>
    </footer>
  )
}
