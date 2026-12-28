import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { organizations } from '../data/site'
import { features } from '../data/features'

function OrganizationCard({ organization: { id, name, description, Icon } }) {
  return (
    <a className={`organization card ${id}`} href={'#' + id}>
      <img src={'/' + id + '.webp'} alt="" loading="lazy" />
      <Icon size={38} />
      <h3>{name}</h3>
      <p>{description}</p>
      <strong>
        Explore <ArrowRight size={17} />
      </strong>
    </a>
  )
}
function DivisionCard({ feature: { id, Icon, title, summary } }) {
  return (
    <Link className="card" to={'/features/' + id}>
      <ArrowUpRight className="corner" size={19} />
      <Icon size={32} />
      <h3>{title}</h3>
      <p>{summary}</p>
    </Link>
  )
}
export default function FeaturesSection() {
  return (
    <>
      <section className="wrap block" id="organizations">
        <p className="label">Our organizations</p>
        <h2>The Techborg Ecosystem</h2>
        <div className="grid">
          {organizations.map((o) => (
            <OrganizationCard key={o.id} organization={o} />
          ))}
        </div>
      </section>
      <section className="band" id="labs">
        <div className="block wrap">
          <p className="label">Techborg Digital Labs</p>
          <h2>Technology Divisions</h2>
          <div className="grid four">
            {features.map((f) => (
              <DivisionCard key={f.id} feature={f} />
            ))}
            <a href="#research" className="card">
              <img src="/labs-logo.webp" alt="" width="34" height="39" loading="lazy" />
              <h3>Research and Development</h3>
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
