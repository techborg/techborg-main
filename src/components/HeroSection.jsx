import { ArrowRight } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'

export default function HeroSection() {
  const theme = useTheme()
  return (
    <section id="home" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <img className="hero-mark" src={`/brand/Techborg-Icon-${theme}.svg`} width="72" height="72" alt="Techborg" />
          <p className="label">Techborg / India</p>
          <h1>Engineering<br />the Future</h1>
          <p>Technology, film and interactive entertainment. Meet the three organisations bringing learning, making and storytelling together.</p>
          <a className="btn primary" href="#organizations">
            Explore our organisations <ArrowRight aria-hidden="true" />
          </a>
        </div>
        <aside className="hero-directory" aria-label="Our organisations">
          <p className="label">Three organisations. One Techborg.</p>
          <a href="#labs"><span>Techborg Digital Labs<small>Digitizing Everything</small></span><ArrowRight aria-hidden="true" /></a>
          <a href="#studios"><span>Techborg Studios<small>Creating Worlds, Telling Stories.</small></span><ArrowRight aria-hidden="true" /></a>
          <a href="#games"><span>Techborg Games<small>Play and Enjoy</small></span><ArrowRight aria-hidden="true" /></a>
        </aside>
      </div>
    </section>
  )
}
