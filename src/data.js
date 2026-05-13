// ─────────────────────────────────────────────────────────────
// Edit this file to customize all site content.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  domain: 'whole-buffalo.com',
  name: 'whole-buffalo',
  tagline: 'a workshop for things worth doing.',
  handle: '~',
  contact: {
    email: 'hello@whole-buffalo.com',
    github: '',     // e.g. 'https://github.com/yourname'
    other: '',      // e.g. 'https://yourblog.com'
  },
  // Used as a fallback when the user denies geolocation.
  fallbackLocation: {
    name: 'New York, NY',
    latitude: 40.7128,
    longitude: -74.0060,
  },
}

export const ABOUT = [
  `I build small, focused projects on things I find genuinely interesting — usually at the intersection of code, craft, and curiosity.`,
  `This site is a record of what I'm working on and why. The list will grow, shrink, and change as ideas earn or lose their place.`,
]

export const INTENTIONS = [
  `My goal isn't to ship the most polished thing on the internet — it's to use the whole buffalo. Every project should teach me something, leave something behind, or both.`,
  `If something here is useful to you, take it. If you want to talk about any of it, the contact link below works.`,
]

// status: 'active' | 'wip' | 'paused' | 'archived'
export const PROJECTS = [
  {
    name: 'project-one',
    desc: 'A short description of what this project does and why it exists.',
    status: 'active',
    tags: ['rust', 'cli'],
    href: '',
  },
  {
    name: 'project-two',
    desc: 'Another project — replace this with your own. One or two sentences works best.',
    status: 'wip',
    tags: ['typescript', 'web'],
    href: '',
  },
  {
    name: 'project-three',
    desc: 'A third example. Tags and status badges are optional.',
    status: 'active',
    tags: ['python'],
    href: '',
  },
  {
    name: 'sketches',
    desc: 'Smaller experiments and unfinished ideas. Some graduate to real projects.',
    status: 'active',
    tags: ['misc'],
    href: '',
  },
]
