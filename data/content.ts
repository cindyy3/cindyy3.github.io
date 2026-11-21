// All the words on the site live here. Edit this file to update the site.
// Anything in [brackets] is a placeholder for you to fill in.

export const site = {
  name: 'Cindy Yang',
  school: 'CS @ Cornell',
  intro: 'I build software people use. [YOUR ONE-LINE INTRO]',
  email: 'cindy.yang310@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/cindyy3' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/cindy-yang-4b2b43247/' },
    { label: 'Resume', href: '#' }, // put resume.pdf in /public and change this to '/resume.pdf'
  ],
  footer: '[a fun footer line]',
};

// Your own handwriting. Save each one as a PNG or SVG with a transparent background
// in /public/handwriting/, then put its path here, e.g. hi: '/handwriting/hi.png'.
// Leave a spot as '' to keep the handwriting font there.
export const handwriting = {
  logo: '', // "cindy y." in the top corner
  hi: '/handwriting/hi.png', // "what's up! i'm" above your name
  nudge: '/handwriting/nudge.png', // "see my stuff down here" next to the arrow
  experience: '/handwriting/experience.png', // section titles
  projects: '/handwriting/projects.png',
  awards: '/handwriting/awards.png',
  skills: '/handwriting/skills.png',
  contact: '/handwriting/contact.png', // "thanks for stopping by! keep in touch"
};

export type Experience = {
  org: string;
  role: string;
  dates: string;
  line: string;
};

export const experience: Experience[] = [
  {
    org: 'Widget Factory',
    role: 'Problem Design Engineer',
    dates: '[dates]',
    line: '[One line on what you do there.]',
  },
  {
    org: 'Gekko Corporation',
    role: 'Software & AI Engineer Intern',
    dates: '[dates]',
    line: 'Sole developer of BeeAI, a RAG-based FAQ assistant that was pitched to IBM.',
  },
  {
    org: 'UW Ubiquitous Computing Lab',
    role: 'Research Intern',
    dates: '[dates]',
    line: 'Worked on body pose estimation using acoustic sensing. [Edit as needed.]',
  },
  {
    org: 'OpenLocus',
    role: 'Data Discovery Intern',
    dates: '[dates]',
    line: '[One line on what you did.]',
  },
  {
    org: 'AlGIRLithm',
    role: 'Programming Competition Organizer',
    dates: '[dates]',
    line: 'One of five organizers of a free programming contest for girls and nonbinary students. Wrote problems, ran the website and helped raise $12K+ for 300+ participants worldwide.',
  },
  {
    org: 'Mighty Coders',
    role: 'Afterschool Program Instructor',
    dates: '[dates]',
    line: '[One line on what you teach.]',
  },
];

export type Project = {
  id: string; // used in the link, e.g. cindyy3.github.io/#huddle
  title: string;
  tag: string; // small handwritten label, e.g. "hackathon project"
  short: string; // one line on the card
  description: string; // the paragraph when the card is opened
  tech: string[];
  links: { label: string; href: string }[];
  // Optional photo: put the file in /public/projects/ and set e.g. image: '/projects/huddle.png'
  image?: string;
  imageAlt?: string;
  caption?: string;
};

export const projects: Project[] = [
  {
    id: 'huddle',
    title: 'Huddle',
    tag: 'hackathon project',
    short: 'An iMessage agent that picks where your friends should meet.',
    description:
      'Huddle is an iMessage agent built on Photon. Text it with your group and it works out where everyone should meet, then sends each person directions. [Add the part you built and how it went.]',
    tech: ['Photon', '[Tech]', '[Tech]'],
    links: [{ label: 'GitHub', href: '#' }, { label: 'Devpost', href: '#' }],
  },
  {
    id: 'codebridge',
    title: 'CodeBridge',
    tag: 'project',
    short: 'A digital literacy platform for students without CS access.',
    description:
      'CodeBridge helps students, especially girls, who don’t have access to computer science classes. It has beginner lessons, an in-browser IDE that runs seven languages and an AI chatbot. It was recognized by Congresswoman Kim Schrier.',
    tech: ['[Tech]', '[Tech]', '[Tech]'],
    links: [{ label: 'GitHub', href: '#' }, { label: 'Live site', href: '#' }],
  },
  {
    id: 'reconomy',
    title: 'Reconomy',
    tag: 'project',
    short: '[One-line description]',
    description: '[Two to four sentences: what Reconomy is, the problem it solves and the part you built.]',
    tech: ['[Tech]', '[Tech]', '[Tech]'],
    links: [{ label: 'GitHub', href: '#' }],
  },
  {
    id: 'financeflow',
    title: 'FinanceFlow',
    tag: 'team project',
    short: 'A full-stack money tool for students, with an AI chatbot.',
    description:
      'FinanceFlow is a personal finance tool for students that I built with a team of three. It tracks spending with charts and has an AI chatbot for money questions. It placed 7th at FBLA States.',
    tech: ['HTML/CSS', 'JavaScript', 'Firebase', 'Chart.js', 'Groq (Llama 3)'],
    links: [{ label: 'GitHub', href: '#' }],
  },
  {
    id: 'engineerher',
    title: 'EngineerHer Journey',
    tag: 'solo project',
    short: 'A site celebrating women in STEM, with a career quiz.',
    description:
      'EngineerHer Journey is a site about women in STEM that I built on my own. It has a STEM history timeline, 12 trailblazer bios, a career quiz and 50+ resources, and has had 415+ visitors from 24 countries.',
    tech: ['[Tech]', '[Tech]', '[Tech]'],
    links: [
      { label: 'Live site', href: 'https://engineerherjourney.vercel.app/' },
      { label: 'GitHub', href: '#' },
    ],
  },
  {
    id: 'spiffygiraffe',
    title: 'SpiffyGiraffe',
    tag: 'just for fun',
    short: 'A Discord bot. [What it does in a few words]',
    description: 'SpiffyGiraffe is a Discord bot. [Two to three sentences on what it does and why you made it.]',
    tech: ['[Tech]', '[Tech]'],
    links: [{ label: 'GitHub', href: '#' }],
  },
  {
    id: 'adaptive-grip',
    title: 'Adaptive Grip',
    tag: 'in progress',
    short: 'Turns a hand scan into a custom 3D-printed grip.',
    description:
      'Adaptive Grip turns a capture of someone’s hand into a custom grip they can 3D print. An iOS app captures the hand, and a web tool builds the printable grip. [Add where it is now.]',
    tech: ['Swift', 'iOS', '[Tech]'],
    links: [{ label: 'GitHub', href: '#' }],
  },
];

export const awards = [
  { name: 'NCWIT Aspirations in Computing', detail: 'National Honorable Mention, WA State Affiliate Winner (3x)' },
  { name: 'ACSL', detail: 'National Finalist (3x)' },
  { name: 'SWENext', detail: 'STEM in Action Award' },
  { name: 'National History Day', detail: 'Top 2 at Nationals' },
];

export const skills = {
  languages: ['Python', 'Java', 'HTML/CSS', 'JavaScript', 'SQL'],
  tools: ['React', 'Firebase/Firestore', 'Fusion 360', 'Git', 'Groq/LLM APIs', 'Flask', 'Postman', 'Docker'],
};
