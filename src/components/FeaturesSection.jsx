import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { organizations } from '../data/site'
import { features } from '../data/features'
import ProductLogo from './ProductLogo'
import { useTheme } from '../hooks/useTheme'

function OrganizationCard({ organization: { id, name, description, tagline, logo } }) {
  const theme = useTheme()
  return (
    <a className={`organization card ${id}`} href={'#' + id}>
      <img className="organisation-mark" src={`/brand/${logo}-Icon-${theme}.svg`} width="72" height="72" alt="" loading="lazy" />
      <h3>{name}</h3>
      <p className="tagline">{tagline}</p>
      <p>{description}</p>
      <strong>
        Explore <ArrowRight size={17} />
      </strong>
    </a>
  )
}
function DivisionCard({ feature: { id, title, summary } }) {
  return (
    <Link className={`card product-${id}`} to={'/features/' + id}>
      <ProductLogo id={id} />
      <ArrowUpRight className="corner" size={19} />
      <h3>{title}</h3>
      <p>{summary}</p>
    </Link>
  )
}
export default function FeaturesSection() {
  const theme = useTheme()
  return (
    <>
      <section className="wrap block" id="organizations">
        <p className="label">Our organisations</p>
        <h2>Three ways to create</h2>
        <div className="grid">
          {organizations.map((o) => (
            <OrganizationCard key={o.id} organization={o} />
          ))}
        </div>
      </section>
      <section className="band" id="labs">
        <div className="block wrap">
          <img className="organisation-mark" src={`/brand/Digital-Labs-Icon-${theme}.svg`} width="72" height="72" alt="" loading="lazy" />
          <p className="label">Techborg Digital Labs</p>
          <h2>Digitizing Everything</h2>
          <p className="section-intro">Explore technology courses, an invite-only AI workspace and distributed Blender rendering.</p>
          <div className="grid four">
            {features.map((f) => (
              <DivisionCard key={f.id} feature={f} />
            ))}
            <a href="#research" className="card">
              <h3>Research and development</h3>
              <strong>
                Explore research <ArrowRight size={17} />
              </strong>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
