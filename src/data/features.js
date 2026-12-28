import { BrainCircuit, Bot, Blocks, Cloud, GraduationCap, Monitor, Plane } from 'lucide-react'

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
    title: 'Artificial Intelligence',
    tagline: 'Intelligence beyond human limits',
    desc: 'Artificial intelligence is intelligence demonstrated by machines, as opposed to the natural intelligence displayed by animals including humans.',
    details: [
      'Machine learning and deep neural networks',
      'Natural language processing and generation',
      'Computer vision and image recognition',
      'Predictive analytics and decision systems',
    ],
  },
  {
    id: 'blockchain',
    title: 'Blockchain',
    tagline: 'Trust without intermediaries',
    desc: 'A blockchain is a growing list of records, called blocks, that are securely linked together using cryptography.',
    details: [
      'Decentralized finance (DeFi) applications',
      'Smart contracts and automated agreements',
      'Supply chain transparency and traceability',
      'Digital identity and secure authentication',
    ],
  },
  {
    id: 'render',
    title: 'Distributed Rendering',
    desc: 'Cloud and distributed rendering divide a scene or sequence across multiple machines. Individual frames can render in parallel before final assembly.',
    details: ['Blender rendering', 'Frame scheduling', 'GPU resource sharing'],
  },
  {
    id: 'learn',
    title: 'E-Learning',
    desc: 'Digital learning combines lessons, practice and feedback in a format people can revisit at their own pace.',
    details: ['Self-paced courses', 'Interactive exercises', 'Digital reference libraries'],
  },
  {
    id: 'os',
    title: 'Techborg OS',
    desc: 'An operating system coordinates hardware and software. Techborg OS focuses on the tools developers need to build and run applications.',
    details: ['Development environments', 'Resource management', 'Application isolation'],
  },
]

const directory = {
  ai: [BrainCircuit, 'Models that interpret language, images and patterns.'],
  render: [Cloud, 'Cloud computing for complex 3D scenes.'],
  learn: [GraduationCap, 'Digital tools for self-paced learning.'],
  os: [Monitor, 'An operating system for developers.'],
  blockchain: [Blocks, 'Shared records and digital identity.'],
  drones: [Plane, 'Aerial imaging and autonomous flight.'],
  robotics: [Bot, 'Machines that work alongside people.'],
}
export const features = Object.entries(directory).map(([id, [Icon, summary]]) => ({
  ...divisions.find((item) => item.id === id),
  Icon,
  summary,
}))
