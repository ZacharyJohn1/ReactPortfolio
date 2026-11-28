// Everything the site says lives in this file. Edit here; the layout follows.
//
// Mark an entry `placeholder: true` and it shows with a dashed outline until
// you replace it. Empty a list (`[]`) and its section disappears from the page
// and the menu.

import portrait from './img/me.jpg';

export const profile = {
  name: 'Zachary Schroeder',
  shortName: 'Zach Schroeder',
  role: 'Full stack engineer, Austin, TX',
  portrait,
  headline: 'I build real-time, AI-integrated tools on Bun and Node.js.',
  intro:
    'I’m a full stack engineer with three years of building and running production systems end to end: real-time messaging, SMS and voice telephony, LLM agents with function calling, and analytics pipelines. I’m comfortable owning a system from architecture through deployment and day-to-day support.',
  email: 'zschroeder34@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/ZacharyJohn1' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/zachary-schroeder1' },
  ],
};

export const work = [
  {
    dates: 'Mar 2023 – present',
    title: 'Software Developer',
    company: 'Foley Prep Inc.',
    location: 'remote',
    points: [
      'Primary developer on four production systems that share one Bun/Node.js, Express, MongoDB and Socket.io foundation. I designed, built and operate all four.',
      'Integrated Twilio SMS and Voice, the Slack API, the OpenAI API and Mindbody into tools used daily by staff and clients.',
      'Restructured the application databases for roughly 40% faster queries.',
      'Cut storage costs 30% by migrating test resources to Google Cloud with custom Node.js scripts.',
    ],
  },
  {
    dates: 'May 2019 – May 2021',
    title: 'Freelance Writer',
    company: 'Valnet',
    location: 'remote',
    points: ['Wrote high-volume technical and entertainment content on tight deadlines.'],
  },
];

export const projects = [
  {
    name: 'Thumper',
    context: 'Staff AI communication hub, Foley Prep',
    summary:
      'A unified SMS and voice inbox. A Socket.io event layer broadcasts threads, typing indicators and call state to every staff dashboard, and calls happen in the browser through the Twilio Voice SDK with hold, mute and TwiML routing. Its AI copilot uses OpenAI function calling across 15+ internal tools, with per-role permission checks and PII controls. A knowledge base extracts Q&A from resolved threads through an approval workflow.',
    stack: ['Bun/Node.js', 'Express', 'MongoDB', 'Socket.io', 'Twilio', 'OpenAI API'],
  },
  {
    name: 'Chati',
    context: 'Client-facing AI assistant, Foley Prep',
    summary:
      'A site-wide chat widget with login-gated AI: an FAQ flow for visitors and account-aware answers for signed-in clients, running Thumper’s function registry in an isolated, user-scoped security context. A voice agent answers inbound calls, and staff can take over any thread, which turns off AI replies and routes the conversation to a person.',
    stack: ['Twilio', 'OpenAI Realtime API', 'Socket.io', 'Slack API'],
  },
  {
    name: 'Benge',
    context: 'Project management board, Foley Prep',
    summary:
      'A Kanban board with fractional-position drag-and-drop, parent and child cards, checklists, file uploads and real-time sync. It sends push notifications on @mentions, and every Monday it posts an AI-written digest of card movement to Slack.',
    stack: ['Socket.io', 'Web Push', 'DigitalOcean Spaces', 'OpenAI API'],
  },
  {
    name: 'Datarach',
    context: 'Analytics dashboard, Foley Prep',
    summary:
      'Revenue, attendance, services, conversions and purchases as year-over-year and month-over-month views, broken down by location, staff, session type and payment method. Built on MongoDB aggregation pipelines with cursor-based pagination and a daily-refresh cache that falls back to the live API for custom ranges.',
    stack: ['MongoDB', 'Bun/Node.js', 'Mindbody API'],
  },
  {
    name: 'Lisan',
    context: 'Session recorder, Foley Prep',
    summary: 'Records tutoring sessions, then transcribes and summarizes the audio.',
    stack: ['Bun/Node.js', 'OpenAI Whisper'],
  },
  {
    name: 'Kansō',
    context: 'Personal project',
    summary:
      'A Letterboxd-style log just for anime: half-star ratings, reviews, Top 5s and lists, with every season of a show grouped into one entry. It pulls show data from AniList, suggests what to watch next from what friends are watching, and sends push alerts when new episodes air. Deployed on Fly.io with a hosted Turso database.',
    stack: ['Bun', 'TypeScript', 'React', 'Turso/libSQL', 'Web Push', 'Fly.io'],
  },
  {
    name: 'ZACH.OS',
    context: 'Personal project',
    summary: 'A JARVIS-style personal AI dashboard, built and deployed on my own time.',
    stack: ['Bun', 'React', 'Vite', 'Turso'],
  },
];

export const education = [
  {
    school: 'University of Texas Boot Camp',
    credential: 'Full Stack Development Certificate',
    dates: '2022',
  },
  {
    school: 'Texas Tech University',
    credential: 'B.A., Electronic Media & Communications',
    dates: '2019',
  },
];

export const skills = [
  { group: 'Languages and runtimes', items: ['JavaScript', 'TypeScript', 'Node.js', 'Bun', 'HTML/CSS'] },
  {
    group: 'Back end and data',
    items: ['Express', 'MongoDB aggregation pipelines', 'Socket.io', 'Turso/SQLite', 'node-schedule', 'Luxon'],
  },
  { group: 'Front end', items: ['React', 'Vite', 'Service Workers', 'Web Push'] },
  {
    group: 'AI',
    items: ['OpenAI API (function calling, Realtime API, Whisper)', 'LLM tool orchestration'],
  },
  {
    group: 'Integrations and cloud',
    items: ['Twilio (SMS, Voice SDK, TwiML)', 'Slack API', 'Google Cloud Storage', 'DigitalOcean Spaces', 'Mindbody API'],
  },
];
