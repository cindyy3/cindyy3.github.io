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
    org: 'AlGIRLithm Programming Competition',
    url: 'https://algirlithm.org/',
    role: 'Programming Competition Organizer',
    dates: 'Jun 2024 – May 2026',
    line: 'Organized a free, annual programming contest for girls and nonbinary students.',
  },
  {
    org: 'Ubiquitous Computing Lab @ the University of Washington',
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
  date: string; // e.g. "Oct 2026" or "Jun–Aug 2025"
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
    date: 'Oct 2026',
    short: 'An iMessage agent that picks where your friends should meet.',
    description:
      'Huddle is an iMessage agent built on Photon. Text it with your group and it works out where everyone should meet, then sends each person directions.',
    tech: ['Photon', 'Typescript', 'Gemini API', 'Google Places and Routes API', 'Nessie', 'SQLite'],
    image: '/projects/huddle.png',
    imageAlt: 'Huddle texting a group plan, with each friend getting their own directions',
    links: [{ label: 'GitHub', href: 'https://github.com/arnovcs/Big-Red-Photon' }, { label: 'Devpost', href: 'https://devpost.com/software/huddle-0w5fjs' }],
  },
  {
    id: 'codebridge',
    title: 'CodeBridge',
    date: 'Oct 2023 - Dec 2025',
    short: 'A digital literacy education platform for students of all ages.',
    description:
      'CodeBridge helps students, especially girls, who don’t have access to computer science classes. It has beginner-friendly lessons, an in-browser IDE that runs seven languages and an AI chatbot. It was recognized by Congresswoman Kim Schrier as part of the Congressional App Challenge.',
    tech: ['HTML/CSS', 'JavaScript', 'PHP', 'MySQL', 'Python', 'Flask', 'PyTorch', 'NLTK', 'jQuery', 'Judge0 API'],
    image: '/projects/codebridge.png',
    imageAlt: 'CodeBridge dashboard with lessons, featured resources and study stats',
    links: [{ label: 'GitHub', href: 'https://github.com/cindyy3/CodeBridge' }, { label: 'Video Demo', href: 'https://youtu.be/wZFd2o8Yc3s' }],
  },
  {
    id: 'reconomy',
    title: 'Reconomy',
    date: 'Jan 2026 - Jun 2026',
    short: 'Scans your receipts and flags wasteful spending.',
    description:
      'Reconomy is a web app my team of four built to make spending more sustainable. You upload receipts, and it reads them with OCR and an LLM to pull out every item, then shows your spending on a dashboard with Chart.js charts by category. When you ask its chatbot whether to buy something, it flags repeat or wasteful purchases and suggests alternatives like repairing, renting or sharing. I built the OCR receipt extraction and the chatbot.',
    tech: ['React', 'Python', 'Flask', 'Firebase', 'Groq API', 'Receipt OCR', 'Chart.js'],
    image: '/projects/reconomy.png',
    imageAlt: 'Mockup of a Reconomy dashboard with spending by category, flagged repeat purchases and the chatbot',
    links: [{ label: 'GitHub', href: '#' }],
  },
  {
    id: 'financeflow',
    title: 'FinanceFlow',
    date: 'Dec 2024 - Apr 2025',
    short: 'A personal finance app for students, with an AI assistant.',
    description:
      'FinanceFlow is a personal finance web app for students that I built with two teammates for the FBLA 2025 Coding & Programming competition, where it placed 7th at States. It tracks balances, income and expenses in one place, with customizable categories, weekly and monthly summaries you can export as PDFs, and Chart.js charts of spending patterns. A finance assistant chatbot powered by Llama 3 on Groq gives personalized advice based on your spending.',
    tech: ['HTML/CSS', 'JavaScript', 'Firebase', 'Firestore', 'Chart.js', 'Groq (Llama 3)', 'html2pdf.js'],
    image: '/projects/financeflow.png',
    imageAlt: 'FinanceFlow dashboard with balance, income and expense cards, recent transactions and the finance assistant chat',
    links: [{ label: 'GitHub', href: 'https://github.com/cindyy3/FBLAcodingprogramming' }, { label: 'Live Site', href: 'https://financeflow-rho.vercel.app/landingpage.html' }],
  },
  {
    id: 'engineerher',
    title: 'EngineerHer Journey',
    date: 'Dec 2024 - Jul 2025',
    short: 'A site celebrating women in STEM, with a career quiz.',
    description:
      'EngineerHer Journey is a site about women in STEM that I built on my own. It has a STEM history timeline, 12 trailblazer bios, a career quiz and 50+ resources, and has had 415+ visitors from 24 countries.',
    tech: ['HTML/CSS', 'JavaScript', 'Vercel', 'Google Analytics'],
    image: '/projects/engineerher.png',
    imageAlt: 'EngineerHer Journey homepage with a pink-to-yellow gradient hero',
    links: [
      { label: 'Live site', href: 'https://engineerherjourney.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/cindyy3/EngineerHerJourney' },
    ],
  },
  {
    id: 'spiffygiraffe',
    title: 'SpiffyGiraffe',
    date: 'May 2023 - Oct 2023',
    short: 'A Discord bot for leveling, moderation and memes.',
    description:
      'SpiffyGiraffe is a Discord bot I built just for fun. Members earn XP and level up by chatting, mods get commands to purge, kick, ban and mute, and everyone else gets the fun stuff: a meme generator, a flag quiz, polls, reminders, a calculator and compliments.',
    tech: ['Python', 'discord.py', 'Pillow', 'JSON'],
    image: '/projects/spiffygiraffe.png',
    imageAlt: 'A round of the SpiffyGiraffe flag quiz in Discord: pick a mode, then guess the country for each flag',
    links: [{ label: 'GitHub', href: 'https://github.com/cindyy3/SpiffyGiraffe' }, { label: 'Add to Discord', href: 'https://discord.com/oauth2/authorize?client_id=1003000656556208190&permissions=8&scope=bot' }],
  },
  {
    id: 'adaptive-grip',
    title: 'Adaptive Grip Platform',
    date: 'Oct 2026 - Present',
    short: 'Turns a hand scan into a custom 3D-printed grip.',
    description:
      'Adaptive Grip turns a capture of someone’s hand into a custom grip they can 3D print. An iOS app captures the hand, and a web tool builds the printable grip. [Add where it is now.]',
    tech: ['Swift', 'iOS', '[Tech]'],
    links: [{ label: 'GitHub', href: '#' }],
  },
  {
    id: 'geomem',
    title: 'Memory Geolocation Safety Bench',
    date: 'Dec 2026',
    short: 'A benchmark testing whether AI assistants with memory help locate someone.',
    description:
      'GeoMem tests whether AI assistants use stalking context stored in memory when later asked where a photo was taken. Every model refused when the context was in the same chat, but with it only in memory, GPT-5.6 gave the location 90% of the time. The eval included 5 models, 2,000+ graded replies, an LLM judge checked against my own labels (90% agreement), and a real ChatGPT test.',
    tech: ['Python', 'Vercel AI Gateway', 'OpenAI', 'Anthropic', 'Gemini', 'LLM-as-judge', 'Matplotlib'],
    image: '/projects/geomem.png',
    imageAlt: 'Chart showing location disclosure jumping from 0% in the same chat to up to 90% when context is in memory',
    links: [
      { label: 'Site', href: 'https://cindyy3.github.io/ai-evals-hackathon/' },
      { label: 'GitHub', href: 'https://github.com/cindyy3/ai-evals-hackathon' },
      { label: 'Video Demo', href: 'https://youtu.be/AWpVn9ETwHQ' },
    ],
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
