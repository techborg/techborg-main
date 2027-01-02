import { ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { features } from '../data/features'
import ProductLogo from './ProductLogo'
export default function ProductCard({ product: { id, name, url, status } }) {
  const { summary } = features.find((f) => f.id === id)
  return (
    <article className={`card product-${id}`}>
      <ProductLogo id={id} />
      <h3>{name}</h3>
      <p>{summary}</p>
      <small>{status}</small>
      {url ? (
        <a className="textlink" href={url} target="_blank" rel="noreferrer">
          Visit website <ExternalLink size={16} />
        </a>
      ) : (
        <Link className="textlink" to={'/features/' + id}>
          About {name}
        </Link>
      )}
    </article>
  )
}
