import { Link, useParams, useLocation } from 'react-router-dom'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { features } from '../data/features'
import { products } from '../data/products'
import { email } from '../data/site'
import ProductLogo from '../components/ProductLogo'

const documents = {
  '/privacy': [
    'Privacy Policy',
    'Site search runs in your browser. This website does not save your search terms or set advertising cookies. Our hosting provider may process network information such as your IP address to deliver and protect the site.',
    'Email links open your own mail application. If you send an enquiry, the recipient receives your address and message. External products and social platforms have their own privacy practices.',
  ],
  '/terms': [
    'Terms of Service',
    'This site provides information about Techborg and its plans. Project descriptions and target platforms are subject to change and do not guarantee availability or a release date.',
    'Use this website lawfully. Images and other content belong to their respective rights holders. External websites and services are subject to their own terms.',
  ],
}
export default function FeaturePage() {
  const { id } = useParams()
  const { pathname } = useLocation()
  const feature = features.find((f) => f.id === id)
  const product = products.find((p) => p.id === id)
  const [title, ...paragraphs] = documents[pathname] || [id ? 'Feature not found' : 'Page not found']
  return (
    <article className="detail wrap block">
      <Link className="textlink" to={feature ? '/#labs' : '/'}>
        <ArrowLeft size={18} />
        Back to {feature ? 'divisions' : 'home'}
      </Link>
      {feature ? (
        <>
          <p className="label">
            Techborg Digital Labs
          </p>
          <h1>{feature.title}</h1>
          <ProductLogo id={id} />
          <p>{feature.desc}</p>
          {product && (
            <div className="actions">
              {product.url && (
                <a className="btn primary" href={product.url} target="_blank" rel="noreferrer">
                  Visit {product.name} <ExternalLink size={16} />
                </a>
              )}
              <small>{product.status}</small>
            </div>
          )}
          <h2>What to explore</h2>
          <ul>
            {feature.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <h2>Explore more</h2>
          <div className="actions">
            {features
              .filter((f) => f.id !== id)
              .map(({ Icon, id, title }) => (
                <Link key={id} className="btn" to={'/features/' + id}>
                  <Icon size={18} />
                  {title}
                </Link>
              ))}
          </div>
        </>
      ) : (
        <>
          <h1>{title}</h1>
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {paragraphs.length > 0 && (
            <a className="textlink" href={'mailto:' + email}>
              {email}
            </a>
          )}
        </>
      )}
    </article>
  )
}
