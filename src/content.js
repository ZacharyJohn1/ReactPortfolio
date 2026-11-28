// Everything the site says lives in this file. Edit here; the layout follows.
//
// Entries marked `placeholder: true` are stand-ins waiting for real details.
// They show on the page with a dashed outline so they are hard to miss.
// Empty a list (`[]`) and its section disappears from the page and the menu.

import portrait from './img/me.jpg';

export const profile = {
  name: 'Zachary Schroeder',
  shortName: 'Zach Schroeder',
  role: 'Full stack developer',
  portrait,
  headline: 'Full stack developer with a background in electronic media.',
  intro:
    'I studied electronic media and communications at Texas Tech, then trained as a full stack developer at the UT Austin coding boot camp. I like building things people actually use, from the database to the button.',
  email: 'zschroeder34@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/ZacharyJohn1' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/zachary-schroeder-513852112/' },
  ],
};

export const work = [
  {
    placeholder: true,
    dates: 'Start – present',
    title: 'Most recent job title',
    company: 'Company name',
    location: 'City, State',
    points: [
      'What you built or owned, and who used it.',
      'A result with a number in it, if you have one.',
    ],
  },
  {
    placeholder: true,
    dates: 'Start – end',
    title: 'Previous job title',
    company: 'Company name',
    location: 'City, State',
    points: ['What you did there in a sentence or two.'],
  },
];

export const projects = [
  {
    placeholder: true,
    name: 'Project name',
    summary: 'One or two sentences on what it does and why you built it.',
    stack: ['React', 'Node', 'PostgreSQL'],
    links: [
      { label: 'Live site', href: '#' },
      { label: 'Source', href: '#' },
    ],
  },
  {
    placeholder: true,
    name: 'Another project',
    summary: 'One or two sentences on what it does and why you built it.',
    stack: ['JavaScript', 'Express', 'MongoDB'],
    links: [{ label: 'Source', href: '#' }],
  },
];

export const education = [
  {
    school: 'UT Austin Boot Camps',
    location: 'Austin, Texas',
    credential: 'Certificate, Full Stack Development',
  },
  {
    school: 'Texas Tech University',
    location: 'Lubbock, Texas',
    credential: 'Bachelor of Arts, Electronic Media & Communications',
  },
];

// Optional. Add a few groups and a Skills block appears under Work.
// Example: { group: 'Front end', items: ['React', 'TypeScript', 'CSS'] }
export const skills = [];
