import { isVisible } from './visibility.js'

export const products = [
  { id: 'ai', name: 'Techborg AI', status: 'Invite-only. Use the link in your invitation.' },
  {
    id: 'render',
    name: 'Techborg Render',
    url: 'https://render.techborg.in/',
    status: 'Website available',
  },
  {
    id: 'learn',
    name: 'Techborg Learn',
    url: 'https://learn.techborg.in/',
    status: 'Access unverified',
  },
  { id: 'os', name: 'Techborg OS', status: 'Availability unconfirmed' },
].filter(({ id }) => isVisible(id))
