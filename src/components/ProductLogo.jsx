import { useTheme } from '../hooks/useTheme'

const artwork = {
  learn: 'Learn',
  ai: 'AI',
  render: 'Render',
  blockchain: 'Blockchain',
}

export default function ProductLogo({ id }) {
  const theme = useTheme()
  const name = artwork[id]
  if (!name) return null
  return (
    <img
      className="product-logo"
      src={`/brand/Techborg-${name}-Logo-${theme === 'dark' ? 'white' : 'light'}.svg`}
      alt={`Techborg ${name}`}
      loading="lazy"
    />
  )
}
