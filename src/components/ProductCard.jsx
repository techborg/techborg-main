import { ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { features } from '../data/features'
export default function ProductCard({ product: { id, name, url, status } }) {
  const { Icon, summary } = features.find((f) => f.id === id)
  return (
    <article className="card">
      <Icon size={32} />
      <h3>{name}</h3>
      <p>{summary}</p>
      <small>{status}</small>
      {url ? (
        <a className="textlink" href={url} target="_blank" rel="noreferrer">
          Visit website <ExternalLink size={16} />
        </a>
      ) : (
        <Link className="textlink" to="/features/os">
          About Techborg OS
        </Link>
      )}
    </article>
  )
}
