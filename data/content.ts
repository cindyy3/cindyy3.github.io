// All the words on the site live here. Edit this file to update the site.
// Anything in [brackets] is a placeholder for you to fill in.

type Site = {
  name: string;
  school: string;
  intro?: string; // optional line under "CS @ Cornell"; leave it out to hide it
  email: string;
  links: { label: string; href: string }[];
  footer: string;
};

export const site: Site = {
  name: 'Cindy Yang',
  school: 'CS @ Cornell',
  email: 'cindy.yang310@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/cindyy3' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/cindy-yang-4b2b43247/' },
  ],
  footer: 'Cindy Yang',
};

// Your own handwriting. Save each one as a PNG or SVG with a transparent background
// in /public/handwriting/, then put its path here, e.g. hi: '/handwriting/hi.png'.
// Leave a spot as '' to keep the handwriting font there.
export const handwriting = {
  hi: '', // "what's up! i'm" above your name
  nudge: '', // "see my stuff down here" next to the arrow
  experience: '', // section titles
  projects: '',
  skills: '',
  contact: '', // "thanks for stopping by! keep in touch"
};

export type Experience = {
  org: string;
  url?: string; // link on the org name
  role: string;
  dates: string;
  line: string;
};

export const experience: Experience[] = [
  {
    org: 'Idler (YC S25)',
    url: 'https://idler.ai/',
    role: 'Problem Design Engineer, Part-time',
    dates: 'Sep 2026 – Present',
    line: 'Design and review coding tasks used to evaluate AI agents.',
  },
  {
    org: 'Gekko Corporation',
    url: 'https://www.gekkocorporation.com/',
    role: 'Software & AI Engineer Intern',
    dates: 'May 2025 – Present',
    line: 'Build AI tools for clients, including a RAG-based FAQ assistant pitched to IBM and a Splunk MCP integration for security analysis.',
  },
  {
    org: 'Mighty Coders',
    url: 'https://www.linkedin.com/company/mightycoders-kids/home/',
    role: 'Afterschool Program Instructor',
    dates: 'Apr 2026 – Jun 2026',
    line: 'Taught elementary-aged kids Scratch and Python in weekly after-school classes.',
  },
  {
    org: 'AlGIRLithm',
    url: 'https://algirlithm.org/',
    role: 'Programming Competition Organizer',
    dates: 'Jun 2024 – May 2026',
    line: 'Organized a free, annual programming contest for girls and nonbinary students.',
  },
  {
    org: 'UW Ubiquitous Computing Lab',
    url: 'https://ubicomplab.cs.washington.edu/',
    role: 'Research Intern',
    dates: 'Jun 2025 – Nov 2025',
    line: 'Built a stereo-camera data collection pipeline and audio classification models for smartphone-based body pose tracking.',
  },
  {
    org: 'OpenLocus AI Lab',
    url: 'https://openlocus.ai/',
    role: 'Data Science Intern',
    dates: 'Jun 2024 – Aug 2024',
    line: 'Synthesized insights from 200+ domain experts into weekly AI market reports.',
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

export type Skill = {
  name: string;
  icons: string[]; // logo files in /public/skills/
};

export const skills: { languages: Skill[]; tools: Skill[] } = {
  languages: [
    { name: 'Python', icons: ['/skills/python.svg'] },
    { name: 'Java', icons: ['/skills/java.svg'] },
    { name: 'HTML/CSS', icons: ['/skills/html5.svg', '/skills/css3.svg'] },
    { name: 'JavaScript', icons: ['/skills/javascript.svg'] },
    { name: 'SQL', icons: ['/skills/sql.svg'] },
  ],
  tools: [
    { name: 'React', icons: ['/skills/react.svg'] },
    { name: 'Firebase/Firestore', icons: ['/skills/firebase.svg'] },
    { name: 'Fusion 360', icons: ['/skills/fusion.svg'] },
    { name: 'Git', icons: ['/skills/git.svg'] },
    { name: 'Groq/LLM APIs', icons: ['/skills/llm.svg'] },
    { name: 'Flask', icons: ['/skills/flask.svg'] },
    { name: 'Postman', icons: ['/skills/postman.svg'] },
    { name: 'Docker', icons: ['/skills/docker.svg'] },
  ],
};
