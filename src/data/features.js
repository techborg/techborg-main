import { BrainCircuit, Bot, Blocks, Cloud, GraduationCap, Monitor, Plane } from 'lucide-react'
import { isVisible } from './visibility.js'

const divisions = [
  {
    id: 'robotics',
    title: 'Robotics',
    tagline: 'Building the machines of tomorrow',
    desc: 'Robotics is an interdisciplinary branch of computer science and engineering involving design, construction, operation, and use of robots.',
    details: [
      'Industrial automation and manufacturing robots',
      'Surgical and medical assistance robots',
      'Autonomous vehicles and self-driving systems',
      'Human-robot interaction and collaborative robotics',
    ],
  },
  {
    id: 'drones',
    title: 'Drones',
    tagline: 'Eyes in the sky, hands on the ground',
    desc: 'Drones have many functions, carrying out search operations after natural disasters, photography and delivering goods.',
    details: [
      'Search and rescue operations in disaster zones',
      'Aerial photography and cinematography',
      'Last-mile delivery logistics',
      'Agricultural monitoring and precision farming',
    ],
  },
  {
    id: 'ai',
    title: 'Techborg AI',
    tagline: 'A workspace for writing, learning and coding',
    desc: 'Techborg AI is an invite-only workspace for writing, learning and coding. Use the link in your invitation to access it.',
    details: [
      'Work through a writing task',
      'Explore a coding question',
      'Review responses and check them against your sources',
    ],
  },
  {
    id: 'blockchain',
    title: 'Techborg Blockchain',
    tagline: 'Shared records and digital identity',
    desc: 'Explore our work on shared records and digital identity. Availability, specifications and terms are yet to be confirmed.',
    details: [
      'Shared records',
      'Digital identity',
    ],
  },
  {
    id: 'render',
    title: 'Techborg Render',
    desc: 'Techborg Render connects distributed Blender rendering with creators and hardware providers. Explore the creator workflow or review the provider role.',
    details: ['Blender rendering for creators', 'Participation for hardware providers', 'Distributed frame processing'],
  },
  {
    id: 'learn',
    title: 'Techborg Learn',
    desc: 'Explore technology courses and find a tutor with Techborg Learn. Choose a skill you want to practise and build on it with guided learning.',
    details: ['AI-powered technology courses', 'Tutors and guided practice', 'A learner community'],
  },
  {
    id: 'os',
    title: 'Techborg OS',
    desc: 'An operating system coordinates hardware and software. Techborg OS focuses on the tools developers need to build and run applications.',
    details: ['Development environments', 'Resource management', 'Application isolation'],
  },
]

const directory = {
  learn: [GraduationCap, 'Explore technology courses and find a tutor.'],
  ai: [BrainCircuit, 'An invite-only workspace for writing, learning and coding.'],
  render: [Cloud, 'Distributed Blender rendering for creators and hardware providers.'],
  os: [Monitor, 'An operating system for developers.'],
  blockchain: [Blocks, 'Shared records and digital identity.'],
  drones: [Plane, 'Aerial imaging and autonomous flight.'],
  robotics: [Bot, 'Machines that work alongside people.'],
}
export const features = Object.entries(directory)
  .filter(([id]) => isVisible(id))
  .map(([id, [Icon, summary]]) => ({
    ...divisions.find((item) => item.id === id),
    Icon,
    summary,
  }))
