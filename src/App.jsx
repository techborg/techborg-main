import { Component, lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import FeaturesSection from './components/FeaturesSection'
import ProductGrid from './components/ProductGrid'
import Footer from './components/Footer'
import { products } from './data/products'
import { metadata } from './data/pages'
import Stories from './components/Stories'
const FeaturePage = lazy(() => import('./pages/FeaturePage'))

class Boundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? (
      <div role="alert" className="block wrap">
        Unable to load this page.{' '}
        <a className="textlink" href="/">
          Reload Techborg
        </a>
      </div>
    ) : (
      this.props.children
    )
  }
}
function PagePosition() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    const { title, headline, description, url, robots } = metadata(pathname)
    document.title = title
    document.querySelector('link[rel=canonical]').href = url
    document.querySelector('meta[name=robots]').content = robots
    document.querySelector('meta[name=description]').content = description
    document.querySelector('meta[property="og:title"]').content = headline
    document.querySelector('meta[property="og:description"]').content = description
    document.querySelector('meta[property="og:url"]').content = url
    if (!hash && key === 'default') return
    const target = document.getElementById(hash.slice(1)) || document.querySelector('main')
    target.tabIndex = -1
    target.focus({ preventScroll: true })
    target.scrollIntoView({ behavior: 'instant' })
  }, [pathname, hash, key])
  return null
}
export default function App() {
  return (
    <Boundary>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex="-1">
        <Suspense
          fallback={
            <p className="block wrap" role="status">
              Loading Techborg…
            </p>
          }
        >
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <HeroSection />
                  <FeaturesSection />
                  <ProductGrid products={products} />
                  <Stories />
                </>
              }
            />
            <Route path="/features/:id" element={<FeaturePage />} />
            <Route path="*" element={<FeaturePage />} />
          </Routes>
          <PagePosition />
        </Suspense>
      </main>
      <Footer />
    </Boundary>
  )
}
