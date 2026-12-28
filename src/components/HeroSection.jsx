import { useState } from 'react'
import { ArrowRight, ArrowLeft, CirclePlay, ChevronDown } from 'lucide-react'

const slides = [
  {
    image: 'world',
    label: 'Technology · Research · Entertainment',
    heading: (
      <>
        Building the Next
        <br />
        Generation of
        <br />
        <span>Digital Worlds.</span>
      </>
    ),
    text: 'Techborg is a technology and creative organization from India, building innovative products, intelligent systems and immersive digital experiences for the world.',
    link: 'organizations',
    action: 'Explore Our Ecosystem',
  },
  {
    image: 'lantern',
    label: 'Techborg Studios',
    heading: (
      <>
        The Last
        <br />
        <span>Monsoon Lantern.</span>
      </>
    ),
    text: 'Explore original productions and the craft of bringing animated worlds to the screen.',
    link: 'studios',
    action: 'Explore Techborg Studios',
  },
  {
    image: 'arcade',
    label: 'Techborg Games',
    heading: (
      <>
        Digital Worlds
        <br />
        <span>Built for Play.</span>
      </>
    ),
    text: 'Discover our plans for original 2D and 3D games across PC, mobile and console.',
    link: 'games',
    action: 'Explore Techborg Games',
  },
]
export default function HeroSection() {
  const [index, setIndex] = useState(0)
  const slide = slides[index]
  return (
    <section id="home" aria-label="Techborg highlights" className="hero">
      <picture key={slide.image}>
        {!index && (
          <>
            <source media="(max-width:700px)" srcSet="/world-mobile.webp" />
            <source media="(max-width:1440px)" srcSet="/world-medium.webp" />
          </>
        )}
        <img fetchpriority="high" src={`/${slide.image}.webp`} alt="" />
      </picture>
      <div className="wrap stage">
        <div className="copy" aria-live="polite">
          <p className="label">{slide.label}</p>
          <h1>{slide.heading}</h1>
          <p>{slide.text}</p>
          <div className="actions">
            <a className="btn primary" href={'#' + slide.link}>
              {slide.action}
              <ArrowRight size={18} />
            </a>
            <button className="btn" disabled title="Showreel unavailable">
              <CirclePlay size={20} />
              Watch Showreel
            </button>
          </div>
        </div>
        <div className="controls">
          <div className="count">
            0{index + 1}
            <div>
              <i style={{ width: `${((index + 1) * 100) / 3}%` }} />
            </div>
            <span>03</span>
          </div>
          <a href="#organizations" className="scroll" aria-label="Scroll to ecosystem">
            <ChevronDown size={22} />
          </a>
          <button aria-label="Previous highlight" onClick={() => setIndex((index + 2) % 3)}>
            <ArrowLeft size={20} />
          </button>
          <button aria-label="Next highlight" onClick={() => setIndex((index + 1) % 3)}>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}
