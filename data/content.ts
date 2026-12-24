// All the words on the site live here. Edit this file to update the site.

export const site = {
  name: 'Cindy Yang',
  tagline: 'cs @ cornell',
  email: 'cindy.yang310@gmail.com',
  github: 'https://github.com/cindyy3',
  linkedin: 'https://www.linkedin.com/in/cindy-yang-4b2b43247/',
};

export type Job = {
  org: string;
  role: string;
  dates: string;
  url: string;
  line: string;
};

// Newest first.
export const jobs: Job[] = [
  {
    org: 'Idler (YC S25)',
    role: 'Problem Design Engineer',
    dates: 'sep 2026 – now',
    url: 'https://idler.ai/',
    line: 'Design and review coding tasks used to evaluate AI agents.',
  },
  {
    org: 'Mighty Coders',
    role: 'Afterschool Instructor',
    dates: 'apr – jun 2026',
    url: 'https://www.linkedin.com/company/mightycoders-kids/home/',
    line: 'Taught elementary kids Scratch and Python in weekly classes.',
  },
  {
    org: 'UW Ubiquitous Computing Lab',
    role: 'Research Intern',
    dates: 'jun – nov 2025',
    url: 'https://ubicomplab.cs.washington.edu/',
    line: 'Built a stereo-camera data pipeline and audio classifiers for smartphone body pose tracking.',
  },
  {
    org: 'Gekko Corporation',
    role: 'Software & AI Engineer Intern',
    dates: 'may 2025 – now',
    url: 'https://www.gekkocorporation.com/',
    line: 'Build AI tools for clients, including a RAG FAQ assistant pitched to IBM and a Splunk MCP integration for security analysis.',
  },
  {
    org: 'AlGIRLithm',
    role: 'Competition Organizer',
    dates: 'jun 2024 – may 2026',
    url: 'https://algirlithm.org/',
    line: 'Organized a free annual programming contest for girls and nonbinary students.',
  },
  {
    org: 'OpenLocus AI Lab',
    role: 'Data Science Intern',
    dates: 'jun – aug 2024',
    url: 'https://openlocus.ai/',
    line: 'Synthesized insights from 200+ domain experts into weekly AI market reports.',
  },
];

export type LinkKind = 'github' | 'devpost' | 'video' | 'site';

export type Project = {
  title: string;
  date: string;
  year: string;
  img: string; // path under /public
  alt: string;
  desc: string;
  tags: string;
  links: { kind: LinkKind; label: string; href: string }[];
};

// Ordered by strength, not by date.
export const projects: Project[] = [
  {
    title: 'CodeBridge',
    date: '2023 – 2025',
    year: '2025',
    img: '/projects/codebridge.png',
    alt: 'CodeBridge lessons and code editor',
    desc: 'Beginner-friendly CS lessons, an in-browser IDE for seven languages and an AI chatbot, for students without CS classes. Recognized in the Congressional App Challenge.',
    tags: 'php · mysql · flask · pytorch · judge0',
    links: [
      { kind: 'github', label: 'GitHub', href: 'https://github.com/cindyy3/CodeBridge' },
      { kind: 'video', label: 'Video', href: 'https://youtu.be/wZFd2o8Yc3s' },
    ],
  },
  {
    title: 'Huddle',
    date: 'Oct 2026',
    year: '2026',
    img: '/projects/huddle.png',
    alt: 'Huddle texting a group plan',
    desc: 'An iMessage agent built on Photon. Text it with your group and it works out where everyone should meet, then sends each person directions.',
    tags: 'typescript · gemini api · google places + routes · sqlite',
    links: [
      { kind: 'github', label: 'GitHub', href: 'https://github.com/arnovcs/Big-Red-Photon' },
      { kind: 'devpost', label: 'Devpost', href: 'https://devpost.com/software/huddle-0w5fjs' },
    ],
  },
  {
    title: 'FinanceFlow',
    date: 'Dec 2024 – Apr 2025',
    year: '2025',
    img: '/projects/financeflow.png',
    alt: 'FinanceFlow landing page, features and dashboard',
    desc: 'A personal finance app for students with categories, exportable PDF summaries, Chart.js charts and a Llama 3 finance assistant. 7th at FBLA States.',
    tags: 'firebase · chart.js · groq · html2pdf',
    links: [
      { kind: 'site', label: 'Live site', href: 'https://financeflow-rho.vercel.app/landingpage.html' },
      { kind: 'github', label: 'GitHub', href: 'https://github.com/cindyy3/FBLAcodingprogramming' },
    ],
  },
  {
    title: 'EngineerHer Journey',
    date: 'Dec 2024 – Jul 2025',
    year: '2025',
    img: '/projects/engineerher.png',
    alt: 'EngineerHer Journey timeline, quiz and homepage',
    desc: 'A site about women in STEM with a history timeline, 12 trailblazer bios, a career quiz and 50+ resources. 415+ visitors from 24 countries.',
    tags: 'javascript · vercel · google analytics',
    links: [
      { kind: 'site', label: 'Live site', href: 'https://engineerherjourney.vercel.app/' },
      { kind: 'github', label: 'GitHub', href: 'https://github.com/cindyy3/EngineerHerJourney' },
    ],
  },
  {
    title: 'Reconomy',
    date: 'Jan – Jun 2026',
    year: '2026',
    img: '/projects/reconomy.png',
    alt: 'Reconomy dashboard mockup',
    desc: 'A web app that reads receipts with OCR and an LLM, charts spending by category, flags wasteful purchases, and answers questions about your spending through a chatbot.',
    tags: 'react · flask · firebase · groq · chart.js',
    links: [],
  },
];

// Each name needs a matching icon at /public/skills/<file>.svg
export const skills: { name: string; file: string }[] = [
  { name: 'Python', file: 'python' },
  { name: 'Java', file: 'java' },
  { name: 'JavaScript', file: 'javascript' },
  { name: 'SQL', file: 'sql' },
  { name: 'HTML/CSS', file: 'html5' },
  { name: 'React', file: 'react' },
  { name: 'Flask', file: 'flask' },
  { name: 'Firebase', file: 'firebase' },
  { name: 'Docker', file: 'docker' },
  { name: 'Git', file: 'git' },
  { name: 'Postman', file: 'postman' },
  { name: 'LLM APIs', file: 'llm' },
  { name: 'Fusion 360', file: 'fusion' },
];
