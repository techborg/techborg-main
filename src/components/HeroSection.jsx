import { useRef, useState } from 'react'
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
  const start = useRef(null)
  const slide = slides[index]
  function move(direction) {
    setIndex((current) => (current + direction + slides.length) % slides.length)
  }
  function onSwipe(event) {
    const first = start.current
    start.current = null
    if (!first || event.touches.length) return
    const last = event.changedTouches[0]
    const dx = last.clientX - first.clientX
    const dy = last.clientY - first.clientY
    if (Math.abs(dx) >= 50 && Math.abs(dx) > 2 * Math.abs(dy)) move(dx < 0 ? 1 : -1)
  }
  return (
    <section
      id="home"
      aria-label="Techborg highlights"
      aria-roledescription="carousel"
      className="hero"
      onTouchStart={(event) => {
        start.current = event.touches.length === 1 ? event.touches[0] : null
      }}
      onTouchEnd={onSwipe}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
        event.preventDefault()
        if (event.target.closest('.copy'))
          event.currentTarget.querySelector('.controls button').focus({ preventScroll: true })
        move(event.key === 'ArrowLeft' ? -1 : 1)
      }}
    >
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
        <div className="slide-stack" aria-live="polite">
          {slides.map((item, position) => (
            <div
              className="copy"
              key={item.image}
              aria-hidden={position !== index}
              role="group"
              aria-roledescription="slide"
              aria-label={`${position + 1} of ${slides.length}`}
            >
              <p className="label">{item.label}</p>
              {position === index ? (
                <h1>{item.heading}</h1>
              ) : (
                <div className="slide-heading">{item.heading}</div>
              )}
              <p>{item.text}</p>
              <div className="actions">
                <a className="btn primary" href={'#' + item.link}>
                  {item.action}
                  <ArrowRight size={18} />
                </a>
                <button className="btn" disabled title="Showreel unavailable">
                  <CirclePlay size={20} />
                  Watch Showreel
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="controls">
          <div className="count" aria-hidden="true">
            0{index + 1}
            <div>
              <i style={{ width: `${((index + 1) * 100) / slides.length}%` }} />
            </div>
            <span>03</span>
          </div>
          <a href="#organizations" className="scroll" aria-label="Scroll to ecosystem">
            <ChevronDown size={22} />
          </a>
          <button aria-label="Previous highlight" onClick={() => move(-1)}>
            <ArrowLeft size={20} />
          </button>
          <button aria-label="Next highlight" onClick={() => move(1)}>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}
