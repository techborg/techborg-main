import { ArrowUpRight, Plus, Network, Orbit, ScanLine } from 'lucide-react'
import { developerLinks, email, forge } from '../data/site'
import { useTheme } from '../hooks/useTheme'

function Notes({ items }) {
  return (
    <div className="notes">
      {items.map(([title, text]) => (
        <details key={title}>
          <summary>
            {title}
            <Plus size={19} />
          </summary>
          <p>{text}</p>
        </details>
      ))}
    </div>
  )
}
function Showcase({ id, name, image, label, title, children, items }) {
  const theme = useTheme()
  return (
    <section id={id} className="wrap split showcase">
      <figure className="still">
        <img src={`/${image}.webp`} loading="lazy" alt="" />
        <figcaption>
          <p className="label">{label}</p>
          <h3>{title}</h3>
        </figcaption>
      </figure>
      <div>
        <img className="organisation-mark" src={`/brand/${id === 'studios' ? 'Studios' : 'Games'}-Icon-${theme}.svg`} width="72" height="72" alt="" loading="lazy" />
        <h2>{name}</h2>
        <p>{children}</p>
        <Notes items={items} />
      </div>
    </section>
  )
}
function ResearchSection() {
  const theme = useTheme()
  const areas = [
    [
      Network,
      'Computing',
      'Distributed Computing · Blockchain Technology',
      'How can a network of machines share a rendering job and recover when one worker goes offline?',
    ],
    [
      Orbit,
      'Computer vision',
      'Artificial Intelligence · Image Processing',
      'How can a model distinguish a moving object from a change in light?',
    ],
    [
      ScanLine,
      'Creative tools',
      'Digital Media Technologies',
      'How can artists preview lighting changes without waiting for an entire scene to render?',
    ],
  ]
  return (
    <section className="block wrap" id="research">
      <p className="label">Questions we explore</p>
      <img className="research-logo" src={`/brand/Research-Logo-${theme === 'dark' ? 'white' : 'light'}.svg`} width="400" height="120" alt="Techborg Research" loading="lazy" />
      <h2>Research and innovation</h2>
      <div className="grid">
        {areas.map(([Icon, name, fields, question]) => (
          <article className="card technical" key={name}>
            <Icon size={24} strokeWidth={2} aria-hidden="true" />
            <h3>{name}</h3>
            <p>{question}</p>
            <small>{fields}</small>
          </article>
        ))}
      </div>
    </section>
  )
}
function OpenSourceSection() {
  return (
    <section className="block wrap split" id="open-source">
      <div>
        <p className="label">Developer community</p>
        <h2>Open source</h2>
        <p>
          Help improve Techborg’s open source projects. Start with a clearer setup guide,
          a bug report or a small fix. Our contributor hub has the steps for your first pull request.
        </p>
        <a className="btn primary" href={`${forge}/#contribute`}>
          Open contributor hub <ArrowUpRight size={16} />
        </a>
      </div>
      <nav aria-label="Open source resources" className="forge-links">
        {developerLinks.map(([title, href, description]) => (
          <a href={href} key={title}>
            <span>{title}<small>{description}</small></span>
            <ArrowUpRight size={20} aria-hidden="true" />
          </a>
        ))}
      </nav>
    </section>
  )
}
function AboutSection() {
  return (
    <section className="band" id="about">
      <div className="block wrap split">
        <div>
          <p className="label">About Techborg</p>
          <h2>Make technology easier to understand, build and use.</h2>
        </div>
        <div>
          <p>
            Techborg Digital Labs is an India-based lab that brings education, AI tools and computing
            resources together. We create practical learning experiences, software and computing tools,
            test emerging engineering ideas and explain what each experiment demonstrates.
          </p>
          <Notes
            items={[
              [
                'Our roots',
                'Techborg’s starting point is a connection between disciplines: the same computing challenges that shape an animated film also shape the tools used to make a game.',
              ],
              [
                'Leadership',
                'For leadership enquiries, interviews or a conversation about partnerships, contact Techborg Digital Labs at ' +
                  email +
                  '.',
              ],
              [
                'Innovation philosophy',
                'Start with a problem a creator faces. Test a small solution, learn from its limits and carry those lessons across the Labs, Studios and Games teams.',
              ],
            ]}
          />
        </div>
      </div>
    </section>
  )
}
function GlobalVision() {
  return (
    <section className="wrap split block">
      <div>
        <p className="label">Global vision</p>
        <h2>From India to the world</h2>
        <p>
          Our ambition is to bring technology and stories made in India to learners, creators and players
          around the world.
        </p>
      </div>
      <svg viewBox="0 0 1080 465" aria-hidden="true" className="map">
        <image href="/map.webp" width="1080" height="465" />
        <path
          d="M775 207 Q520 -130 220 150 M775 207 Q440 -30 355 330 M775 207 Q645 55 550 118 M775 207 Q913 118 960 355 M775 207 Q906 78 952 165 M775 207 Q670 135 570 315"
          stroke="#00baff"
          strokeWidth="2"
          fill="none"
        />
        <circle cx="775" cy="207" r="10" fill="white" />
      </svg>
    </section>
  )
}
function Newsroom() {
  return (
    <section className="band" id="newsroom">
      <div className="block wrap split">
        <div>
          <p className="label">Inside Techborg</p>
          <h2>Newsroom</h2>
          <a className="textlink" href={`mailto:${email}?subject=Media%20enquiry`}>
            Media enquiries <ArrowUpRight size={16} />
          </a>
        </div>
        <Notes
          items={[
            [
              'Company · Meet the organisations',
              'Digital Labs focuses on engineering and research. Studios develops screen stories, while Games explores interactive worlds.',
            ],
            [
              'Product · Techborg Render',
              'Techborg Render connects Blender rendering workloads with hardware providers. Visit the platform directory for the website.',
            ],
            [
              'Research · Why split a render?',
              'At 24 frames per second, ten seconds of animation need 240 frames. When each frame can be calculated independently, several machines can work on the shot at once. Transferring scene files and balancing slower frames are two practical limits on that speedup.',
            ],
            [
              'Studios · The Last Monsoon Lantern',
              'The Last Monsoon Lantern is a featured upcoming project. A premiere date and trailer have yet to be announced.',
            ],
            [
              'Games · Development outlook',
              'Our plans span 2D and 3D games. No release dates or platform launches have been announced.',
            ],
          ]}
        />
      </div>
    </section>
  )
}
function Careers() {
  return (
    <section className="block wrap" id="careers">
      <p className="label">Work with us</p>
      <h2>Careers and community</h2>
      <div className="grid">
        {[
          [
            'Careers and internships',
            'Ask about future opportunities and introduce us to your work.',
            'Career enquiry',
          ],
          [
            'Developer community',
            'Learn how to report bugs, improve documentation and submit changes.',
            'Explore open source',
            '#open-source',
          ],
          [
            'Partnerships',
            'Discuss a research collaboration, production or technology partnership.',
            'Partnership enquiry',
          ],
        ].map(([title, text, action, url]) => (
          <a
            className="card"
            key={title}
            href={url || `mailto:${email}?subject=${encodeURIComponent(action)}`}
          >
            <h3>{title}</h3>
            <p>{text}</p>
            <strong>
              {action}
              <ArrowUpRight size={17} />
            </strong>
          </a>
        ))}
      </div>
    </section>
  )
}
export default function Stories() {
  return (
    <>
      <div className="band reels">
        <Showcase
          id="studios"
          image="lantern"
          name="Techborg Studios"
          label="Upcoming production"
          title="The Last Monsoon Lantern"
          items={[
            [
              'Original films and series',
              'Our focus is original storytelling for animation, movies, series and digital entertainment. Release details for The Last Monsoon Lantern are yet to be announced.',
            ],
            [
              'Behind the scenes · Lighting',
              'In a night scene, a warm point of light draws the eye against blue shadows. Reflections can carry that focal point across the frame, guiding the audience without a line of dialogue.',
            ],
          ]}
        >
          From an early storyboard to a finished frame, our studio explores how movement, light and sound
          tell a story.
        </Showcase>
        <Showcase
          id="games"
          image="arcade"
          name="Techborg Games"
          label="Development outlook"
          title="Original 2D and 3D games"
          items={[
            [
              'Platform ambitions',
              'PC, mobile and console are target platforms. Our design interests include touch controls, gamepad input and keyboard play.',
            ],
            [
              'Upcoming releases',
              'Original projects are planned. Game titles, launch dates and storefronts have yet to be announced.',
            ],
          ]}
        >
          We aim to create worlds that players can explore and change, from a single 2D level to a fully
          navigable 3D environment.
        </Showcase>
      </div>
      <ResearchSection />
      <OpenSourceSection />
      <AboutSection />
      <GlobalVision />
      <Newsroom />
      <Careers />
    </>
  )
}
