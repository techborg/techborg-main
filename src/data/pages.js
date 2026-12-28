import { features } from './features.js'

export const origin = 'https://techborg.in'

export const pages = {
  '/': {
    name: 'Technology, Research and Entertainment',
    headline: 'Techborg — Building the Next Generation of Digital Worlds.',
    description:
      'Explore Techborg Digital Labs, Studios and Games: intelligent systems, research, original films and interactive experiences from India.',
  },
  ...Object.fromEntries(
    features.map(({ id, title, summary }) => [
      `/features/${id}`,
      { name: title, description: `${title} at Techborg Digital Labs. ${summary}` },
    ]),
  ),
  '/privacy': {
    name: 'Privacy Policy',
    description: 'Learn how Techborg handles site searches, hosting information and email enquiries.',
  },
  '/terms': {
    name: 'Terms of Service',
    description: 'Read the terms for using the Techborg website, its content and external links.',
  },
}

export function metadata(pathname) {
  const page = pages[pathname]
  const title = `${page?.name || 'Page not found'} | Techborg`
  return {
    title,
    headline: page?.headline || title,
    description: page?.description || 'The requested Techborg page could not be found.',
    url: origin + pathname,
    robots: page ? 'index,follow' : 'noindex',
  }
}
