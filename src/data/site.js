import { Cpu, Clapperboard, Gamepad2 } from 'lucide-react'
export const organizations = [
  {
    id: 'labs',
    name: 'Techborg Digital Labs',
    Icon: Cpu,
    description: 'Technology, engineering and research.',
  },
  {
    id: 'studios',
    name: 'Techborg Studios',
    Icon: Clapperboard,
    description: 'Animation, films and entertainment.',
  },
  {
    id: 'games',
    name: 'Techborg Games',
    Icon: Gamepad2,
    description: 'Interactive experiences and game development.',
  },
]
export const navigation = {
  home: 'Home',
  about: 'About',
  organizations: 'Organizations',
  products: 'Products',
  research: 'Research',
  'open-source': 'Open Source',
  careers: 'Careers',
  newsroom: 'Newsroom',
  contact: 'Contact',
}
export const email = 'mail@techborg.in'
export const github = 'https://github.com/techborg'
export const forge = import.meta.env.VITE_FORGE_URL || 'https://git.techborg.in'
