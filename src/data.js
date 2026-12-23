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
  // Weather shown until a visitor chooses to use their own location.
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
    name: 'budgeting-app',
    desc: 'A web app for tracking income and expenses by category, with a monthly limit for each expense category.',
    status: 'wip',
    tags: ['typescript', 'next.js'],
    href: 'https://budgeting-app-theta-eight.vercel.app',
  },
  {
    name: 'bastion',
    desc: 'A castle-building strategy game for 2 to 4 friends, played in the browser. Run an economy, raise walls and lay siege.',
    status: 'wip',
    tags: ['typescript', 'game'],
    href: 'https://bastionclient-production.up.railway.app/',
  },
  {
    name: 'congress-bill-tracker',
    desc: 'Tracks bills in the US Congress. Each bill is a text file, and every change to it is recorded with what changed and why.',
    status: 'wip',
    tags: ['typescript', 'astro'],
    href: 'https://congress-bill-tracker-production.joshdevprojects1.workers.dev',
  },
  {
    name: 'larkstock',
    desc: 'Inventory and checkout software for bookstores, covering stock, sales, buybacks, lending and special orders.',
    status: 'active',
    tags: ['python', 'fastapi'],
    href: 'https://app.larkstock.com/app',
  },
]
