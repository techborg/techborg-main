import { Cpu, Clapperboard, Gamepad2 } from 'lucide-react'
export const organizations = [
  {
    id: 'labs',
    name: 'Techborg Digital Labs',
    Icon: Cpu,
    tagline: 'Digitizing Everything',
    logo: 'Digital-Labs',
    description: 'Technology, engineering and research.',
  },
  {
    id: 'studios',
    name: 'Techborg Studios',
    Icon: Clapperboard,
    tagline: 'Creating Worlds, Telling Stories.',
    logo: 'Studios',
    description: 'Animation, films and entertainment.',
  },
  {
    id: 'games',
    name: 'Techborg Games',
    Icon: Gamepad2,
    tagline: 'Play and Enjoy',
    logo: 'Games',
    description: 'Interactive experiences and game development.',
  },
]
export const navigation = {
  home: 'Home',
  about: 'About',
  organizations: 'Organisations',
  products: 'Products',
  research: 'Research',
  'open-source': 'Open source',
  careers: 'Careers',
  newsroom: 'Newsroom',
  contact: 'Contact',
}
export const email = 'mail@techborg.in'
export const github = 'https://github.com/techborg'
export const forge = (import.meta.env.VITE_FORGE_URL || 'https://git.techborg.in').replace(/\/+$/, '')
export const developerLinks = [
  ['Explore projects', `${forge}/assets/contribute/explore.html`, 'Search issues, bookmark repositories and follow activity.'],
  ['Project showcase', `${forge}/assets/contribute/projects.html?v=2`, 'Read documentation, compare changes and download releases.'],
  ['Find a first task', `${forge}/?discover=1#contribute`, 'Match your skills with open tasks or ask for a mentor.'],
  ['Developer portal', `${forge}/assets/contribute/developers.html?v=3`, 'Try the API and download Python and JavaScript SDKs.'],
  ['Integrations', `${forge}/assets/contribute/integrations.html`, 'Set up webhooks, notifications and OAuth applications.'],
]
