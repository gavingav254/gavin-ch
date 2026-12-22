import type { NavItem, Profile } from '@/types';

export const profile: Profile = {
  brand: 'GAVIN.CH',
  fullName: 'Gavin Chesebe',
  headline: 'AI ENGINEER. BUILDER. CREATIVE TECHNOLOGIST.',
  roles: ['AI ENGINEER', 'BUILDER', 'CREATIVE TECHNOLOGIST'],
  coreStatement:
    "I build intelligent systems, engineer digital experiences, and explore what's possible when human creativity meets artificial intelligence.",
  heroStatement:
    'I build intelligent systems and digital experiences at the intersection of technology, automation and human creativity.',
  introQuote: "I BUILD WHAT DOESN'T EXIST YET.",
  identity: {
    introLine: 'ONE MIND. TWO DIMENSIONS.',
    roles: 'AI ENGINEER / SOFTWARE DEVELOPER / WRITER',
    duality: 'CREATOR × ENGINEER',
    statement:
      "I turn ideas into intelligent systems, digital experiences and things that didn't exist before.",
    supporting:
      'Exploring the intersection of artificial intelligence, software engineering, automation, communication and human creativity.',
    creator: { label: 'CREATOR', tagline: 'Ideas, stories, imagination and expression.' },
    engineer: { label: 'ENGINEER', tagline: 'Intelligence, systems, code and automation.' },
    scrollCue: 'EXPLORE THE MIND',
    portrait: {
      src: '/images/portrait.jpg',
      alt: 'Gavin Chesebe outdoors, adjusting his sunglasses, wearing a black blazer over a white t-shirt.',
    },
    codeFragments: [
      'def build(idea):',
      '  return system(idea)',
      '',
      'webhook -> agent',
      'POST /api/assistant',
    ],
  },
  siteUrl: 'https://gavinchesebe.vercel.app',
  email: 'gavinchesebe2005@gmail.com',
  github: {
    label: 'GitHub',
    handle: 'gavingav254',
    url: 'https://github.com/gavingav254',
  },
  linkedin: {
    label: 'LinkedIn',
    handle: 'Gavin Chesebe',
    url: 'https://linkedin.com/in/gavin-chesebe-7b6967447',
  },
  // Set a city or region here to show it in the hero and contact sections.
  location: '',
  availability: {
    label: 'Currently building & experimenting',
    // Set to true only when you are actively open to roles.
    openToEmployment: false,
    openToCollaboration: true,
  },
  education: {
    institution: 'University of Embu',
    degree: "Bachelor's degree in Communication and Media",
    year: 'Second year',
    expectedGraduation: '2029',
  },
  biography: [
    'My journey sits at the intersection of communication, creativity and technology. I am interested in how intelligent systems can transform the way people create, communicate and solve problems.',
    'I experiment with artificial intelligence, software development, automation and digital experiences. I enjoy moving from an idea to a working system, exploring new tools and understanding the architecture behind the technology.',
    'I believe the future belongs to people who can combine technical understanding with imagination and human insight.',
  ],
  philosophy: [
    {
      title: 'Technology is a medium, not a destination',
      body: 'Technology is not just a tool. It is a medium for experimentation, problem-solving, expression and building things that did not previously exist.',
    },
    {
      title: 'Understand the architecture',
      body: 'I enjoy moving from an idea to a working system, exploring new tools and understanding the architecture behind the technology. The surface is rarely the interesting part.',
    },
    {
      title: 'Imagination with rigour',
      body: 'The future belongs to people who can combine technical understanding with imagination and human insight. One without the other produces either ideas that never run, or systems nobody wants.',
    },
  ],
  intersection: {
    nodes: [
      {
        id: 'communication',
        label: 'COMMUNICATION',
        body: 'The part of the work that decides whether anything lands: framing a problem, writing clearly, and understanding the person on the other side of the screen.',
      },
      {
        id: 'engineering',
        label: 'ENGINEERING',
        body: 'The part that makes it real: Python, web systems, APIs, automation pipelines and the architecture underneath an idea.',
      },
      {
        id: 'creativity',
        label: 'CREATIVITY',
        body: 'The part that makes it worth building: interface experiments, interactive systems, and the willingness to try a shape nobody has tried before.',
      },
    ],
    links: [
      {
        from: 'communication',
        to: 'engineering',
        body: 'Technical writing, documentation and interfaces that explain what a system does and why it exists.',
      },
      {
        from: 'engineering',
        to: 'creativity',
        body: 'Prototypes that move: interactive web experiences, 3D scenes and tools that feel deliberate rather than assembled.',
      },
      {
        from: 'creativity',
        to: 'communication',
        body: 'Storytelling and media sense: the human context a system has to live inside before anyone trusts it.',
      },
    ],
  },
  learningArc: [
    {
      id: 'communication-first',
      title: 'Communication first',
      body: 'Studying Communication and Media at the University of Embu. How people receive information, what persuades them, and what gets ignored.',
    },
    {
      id: 'code-second',
      title: 'Code as a second language',
      body: 'Python, web fundamentals, Git and GitHub. Learning to move from an idea in a notebook to something that runs and can be shared.',
    },
    {
      id: 'ai-medium',
      title: 'AI as a medium',
      body: 'Language models, prompt design and AI-assisted development. Building ULTRON around voice, and testing how models behave inside real interfaces.',
    },
    {
      id: 'systems',
      title: 'Automation & systems',
      body: 'n8n workflows, API-driven pipelines and orchestration concepts: connecting services so work happens without being babysat.',
    },
    {
      id: 'next',
      title: 'What comes next',
      body: 'Deeper engineering fundamentals, language design through VYRA, and shipping products that people actually use.',
      current: true,
    },
  ],
  contact: {
    headline: "LET'S BUILD SOMETHING THAT MATTERS.",
    supporting:
      "Have an idea, a challenge, or an interesting possibility? Let's explore what we can create.",
  },
  writing: {
    publication: 'MENTALIST',
    title: 'A THOUSAND WAYS TO BE HUMAN',
    byline: 'Gavin Chesebe',
    themes: [
      'Psychology',
      'Human behaviour',
      'Cognitive psychology',
      'Social psychology',
      'Relationships',
      'Philosophy of mind',
      'Technology and society',
      'Human-AI interaction',
    ],
    note: 'No essays are published yet. The entries below are planned pieces, kept here so the publication structure exists before the writing does.',
  },
  seo: {
    title: 'Gavin Chesebe | AI Engineer & Creative Technologist',
    description:
      'Explore the work, experiments and ideas of Gavin Chesebe, an AI-focused developer and creative technologist building intelligent systems and digital experiences.',
  },
};

export const navigation: NavItem[] = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'work', label: 'WORK', href: '#work' },
  { id: 'lab', label: 'LAB', href: '#lab' },
  { id: 'writing', label: 'WRITING', href: '#writing' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];
