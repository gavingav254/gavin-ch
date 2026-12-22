import type { Project } from '@/types';

/**
 * Single source of truth for the Workshop.
 * Add a record here and it appears in the gallery, filters, sitemap and the assistant's knowledge.
 * `implemented` must only contain what exists today; everything else belongs in `proposed`.
 */
export const projects: Project[] = [
  {
    slug: 'ultron',
    index: '01',
    name: 'ULTRON',
    tagline: 'A voice-first AI assistant built around Python, Flask and a Groq-hosted language model.',
    category: 'AI / Python / Personal Assistant',
    disciplines: ['AI'],
    status: 'in-development',
    statusNote:
      'In development. The components below are what the build is organised around, not a finished feature list.',
    summary:
      'An experimental AI assistant built around voice interaction, language models and desktop-oriented assistance.',
    problem:
      'Most assistants are chat windows you have to type into. ULTRON asks what happens when the assistant listens and speaks instead, and what it takes to make that loop feel usable rather than awkward.',
    solution:
      'A Python service that ties speech recognition, a Groq-hosted language model and text-to-speech together behind a Flask layer, so each part of the conversation loop can be tuned and replaced independently.',
    implemented: [
      'Python and Flask service layer coordinating the conversation loop',
      'Language model responses through the Groq API',
      'Speech recognition for voice input',
      'Text-to-speech for spoken replies',
    ],
    proposed: [
      'Deeper desktop integration and system actions',
      'Memory that carries across sessions',
      'Tool use for multi-step tasks',
      'Interrupt handling and more natural turn-taking',
    ],
    stack: ['Python', 'Flask', 'Groq API', 'Speech recognition', 'Text-to-speech'],
    media: [
      {
        kind: 'placeholder',
        motif: 'assistant',
        alt: 'Placeholder visual for ULTRON: no screenshot has been published yet.',
        caption: 'No screenshot published yet. ULTRON is still in development.',
      },
    ],
    architecture: [
      'Voice in — speech recognition turns audio into text',
      'Flask layer — routes the request and holds the conversation state',
      'Groq-hosted model — produces the response',
      'Voice out — text-to-speech turns the response back into audio',
      'The loop is the product: latency and turn-taking decide whether it feels like a conversation',
    ],
    caseStudy: [
      {
        heading: 'Why voice first',
        body: [
          'Typing is a small tax that every assistant charges, and it is the reason most of them stay in a browser tab. ULTRON starts from the opposite assumption: the interface should be speech, and everything else should get out of the way.',
          'That choice changes what matters. Model quality still matters, but response latency, interruption handling and how the assistant behaves when it mishears you matter just as much.',
        ],
      },
      {
        heading: 'The architecture',
        body: [
          'The build is a loop of four parts: speech recognition, a Flask service layer, a Groq-hosted language model and text-to-speech. Keeping them separate makes it possible to change one without rebuilding the rest.',
          'The service layer is where the interesting decisions live: how much conversation history to send, how to keep the assistant inside its role, and what to do when a step fails.',
        ],
      },
      {
        heading: 'Open engineering questions',
        body: [
          'How much of the perceived quality of a voice assistant comes from latency rather than the model? What is the minimum context that keeps a conversation coherent? What happens to the experience when speech recognition is wrong and the assistant answers the wrong question confidently?',
          'These are the experiments driving the project forward, and the reason its status is still in development.',
        ],
      },
    ],
  },
  {
    slug: 'sharely',
    index: '02',
    name: 'SHARELY',
    tagline: 'A platform concept for sharing premium digital subscriptions among university students.',
    category: 'Fintech-adjacent marketplace / Subscription sharing',
    disciplines: ['Product', 'Web'],
    status: 'concept',
    statusNote: 'Concept stage. Nothing below is built — every feature on this page is proposed.',
    summary:
      'A digital platform concept exploring how university students can access and coordinate shared subscriptions and premium digital services.',
    problem:
      'Students pay full price for subscriptions they use for a fraction of the month, and the alternative is informal: group chats, screenshots, and trust that nobody abuses the shared access. There is no structure for discovery, matching, payment or accountability.',
    solution:
      'A platform concept that treats shared access as a product rather than an arrangement: discover available subscriptions, list spare spaces, match members, coordinate payment through M-Pesa, and keep the group accountable over time.',
    implemented: [],
    proposed: [
      'Subscription discovery across services students already use',
      'Listing available subscription spaces',
      'Member matching for groups that are not full',
      'Payment coordination through M-Pesa',
      'Trust and accountability mechanics between members',
      'Time-based access concepts',
    ],
    stack: [],
    media: [
      {
        kind: 'placeholder',
        motif: 'marketplace',
        alt: 'Placeholder visual for Sharely: concept stage, no product screenshots exist.',
        caption: 'Concept stage. There is no interface to screenshot yet.',
      },
    ],
    caseStudy: [
      {
        heading: 'The gap it looks at',
        body: [
          'Sharing already happens, just without infrastructure. The interesting question is not whether students will share — they already do — but what a platform would have to provide for that behaviour to be safe and repeatable.',
        ],
      },
      {
        heading: 'What the concept proposes',
        body: [
          'Four layers: discovery so people can find what is available, matching so groups fill up, payments so money moves predictably, and trust so members behave. M-Pesa is the natural payment rail for the audience, and time-based access is one way to keep a shared account from being abused.',
        ],
      },
      {
        heading: 'What is unresolved',
        body: [
          'The hard parts are legal and behavioural rather than technical. Terms of service for most subscription products do not anticipate sharing, and a trust system only works if it can handle disputes.',
          'This is recorded as a concept, and the page is explicit about that: nothing here has been built.',
        ],
      },
    ],
  },
  {
    slug: 'moovio',
    index: '03',
    name: 'MOOVIO',
    tagline: 'A streaming platform concept built around free ad-supported access, licensing and admin-managed distribution.',
    category: 'Digital entertainment / Streaming platform',
    disciplines: ['Product', 'Web'],
    status: 'concept',
    statusNote:
      'Concept stage. There is no catalogue and no licensing agreement. This page describes the product direction and the acquisition model it would need.',
    summary:
      'An ambitious digital entertainment platform concept exploring free advertising-supported content, licensed premium content, subscriptions, rentals and administrator-managed distribution.',
    problem:
      'Streaming is priced for people who can afford a monthly subscription, which prices out a large part of the audience. At the same time, a platform that wants premium content has to solve acquisition and licensing before it can solve playback.',
    solution:
      'A tiered model: a free, advertising-supported tier for reach; licensed premium content for depth; subscriptions and rentals for people who want more. An administrator-managed distribution layer controls what appears where and when.',
    implemented: [],
    proposed: [
      'Free, advertising-supported tier',
      'Licensed premium catalogue',
      'Subscriptions',
      'Rentals for single titles',
      'Administrator-managed distribution and scheduling',
      'Content acquisition pipeline for rights holders',
    ],
    stack: [],
    media: [
      {
        kind: 'placeholder',
        motif: 'streaming',
        alt: 'Placeholder visual for Moovio: concept stage, no product screenshots exist.',
        caption: 'Concept stage. There is no catalogue and no interface to show.',
      },
    ],
    caseStudy: [
      {
        heading: 'The product vision',
        body: [
          'Moovio is an attempt to design a streaming service from the distribution side first: what gets shown, to whom, and how it is paid for, before worrying about the player.',
        ],
      },
      {
        heading: 'Content acquisition as architecture',
        body: [
          'A platform like this stands or falls on rights. The concept treats acquisition as a first-class system: a pipeline for rights holders to submit content, an administrator layer that decides placement and windows, and a catalogue model that distinguishes free, subscription and rental availability.',
        ],
      },
      {
        heading: 'What would have to be true',
        body: [
          'Licensing agreements, an advertising pipeline that can actually fill inventory, and a catalogue large enough to retain anyone. None of that exists today, which is why the project is recorded as a concept rather than a product.',
        ],
      },
    ],
  },
  {
    slug: 'campus-eats',
    index: '04',
    name: 'CAMPUS EATS',
    tagline: 'A food ordering and delivery platform concept for the University of Embu ecosystem.',
    category: 'Food technology / Campus marketplace',
    disciplines: ['Product', 'Web'],
    status: 'concept',
    statusNote: 'Concept stage. The features below are being explored, not shipped.',
    summary:
      'A university-focused food ordering and delivery platform concept for the University of Embu ecosystem.',
    problem:
      'Ordering food on campus runs through phone calls, WhatsApp threads and word of mouth. Vendors lose orders, students cannot see what is available, and nobody knows who is delivering or when it will arrive.',
    solution:
      'A marketplace concept that puts vendors, discovery, ordering and delivery coordination in one place, with payment options that match how students actually pay: M-Pesa, or cash on delivery.',
    implemented: [],
    proposed: [
      'Multiple food vendors on one platform',
      'Food discovery and menus',
      'Ordering',
      'M-Pesa payments',
      'Cash on delivery',
      'Delivery coordination',
    ],
    stack: [],
    media: [
      {
        kind: 'placeholder',
        motif: 'food',
        alt: 'Placeholder visual for Campus Eats: concept stage, no product screenshots exist.',
        caption: 'Concept stage. There is no interface to screenshot yet.',
      },
    ],
    caseStudy: [
      {
        heading: 'Why a campus marketplace',
        body: [
          'A campus is a dense, bounded market with a shared payment culture and a delivery radius small enough to walk. That makes it a realistic place to test a marketplace idea without solving logistics for a whole city.',
        ],
      },
      {
        heading: 'What is being explored',
        body: [
          'The feature set being explored covers the full loop: vendors listing food, students discovering and ordering, payment through M-Pesa or cash on delivery, and coordination of who delivers what.',
        ],
      },
      {
        heading: 'Open questions',
        body: [
          'Who delivers — vendors, students, or a dedicated pool? How does the platform handle a vendor that is offline? What happens when an order is wrong? These decisions shape the architecture far more than the ordering screen does.',
        ],
      },
    ],
  },
  {
    slug: 'vyra',
    index: '05',
    name: 'VYRA',
    tagline: 'An experimental general-purpose programming language project with a modern syntax.',
    category: 'Programming language / Experimental engineering',
    disciplines: ['Language'],
    status: 'research',
    statusNote:
      'Research stage. There is no working interpreter or compiler — this page covers design direction and experiments only.',
    summary:
      'An experimental general-purpose programming language project with a modern syntax and Python-based implementation ambitions.',
    problem:
      'Language design is usually taught as theory. VYRA is an attempt to learn it by doing: what does a syntax feel like when you design it deliberately, and what does it take to make that syntax actually executable?',
    solution:
      'A design-first approach. Start from a language philosophy and a written specification, test syntax experiments against real programs, and work toward an interpreter implemented in Python.',
    implemented: [],
    proposed: [
      'Language specification',
      'Syntax experiments against real example programs',
      'Interpreter development in Python',
      'Tooling: formatter, diagnostics, editor support',
      'A standard library',
    ],
    stack: ['Python (implementation target)'],
    media: [
      {
        kind: 'placeholder',
        motif: 'language',
        alt: 'Placeholder visual for VYRA: research stage, no language implementation screenshots exist.',
        caption: 'Research stage. There is no interpreter to demonstrate yet.',
      },
    ],
    architecture: [
      'Design — philosophy and specification before syntax',
      'Experiments — small programs used to test how the syntax reads',
      'Implementation — an interpreter in Python as the first target',
      'Roadmap — tooling and a standard library once the core is stable',
    ],
    caseStudy: [
      {
        heading: 'Language philosophy',
        body: [
          'A language is an interface for thinking. VYRA starts from the position that modern syntax should be readable without being verbose, and that the interesting design work happens in the places languages usually hide: errors, scoping and how a program reads six months later.',
        ],
      },
      {
        heading: 'Syntax experiments',
        body: [
          'Design decisions are tested by writing small programs and judging how they read. This is deliberately slow: a syntax that looks elegant in a slide often collapses once it has to handle a real edge case.',
        ],
      },
      {
        heading: 'Interpreter direction and roadmap',
        body: [
          'The implementation ambition is an interpreter written in Python, which keeps the focus on language semantics rather than performance. The roadmap after that is diagnostics, tooling and a standard library.',
          'None of this is complete. There is no compiler and no production-ready language, and this page does not claim otherwise.',
        ],
      },
    ],
  },
  {
    slug: 'errands-service',
    index: '06',
    name: 'ERRANDS SERVICE',
    tagline: 'A live errand dispatcher for University of Embu students and runners, with map tracking.',
    category: 'Digital services / Web development',
    disciplines: ['Web', 'AI'],
    status: 'deployed',
    statusNote: 'Deployed and publicly reachable at errands-service.vercel.app.',
    summary:
      'An errand dispatcher for University of Embu students and runners that uses AI to optimise campus logistics, with a student portal, a runner dashboard and live map tracking.',
    problem:
      'Campus errands are arranged informally. A student needs something picked up or delivered, a runner is available, and the whole arrangement happens through messages with no visibility of status or location.',
    solution:
      'A web application with two sides: a student portal for placing errand requests and a runner dashboard for fulfilling them, tied together by live map tracking and a Gemini-backed logistics layer.',
    implemented: [
      'Student portal for placing errand requests',
      'Runner dashboard for managing and fulfilling requests',
      'Live map tracking of runners with Leaflet',
      'Gemini API integration for logistics and optimisation',
      'Authentication for students and runners',
    ],
    proposed: [
      'Runner verification and ratings',
      'Notifications for request updates',
      'Coverage beyond the University of Embu campus',
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Leaflet', 'Google Gemini API', 'Vite'],
    media: [
      {
        kind: 'placeholder',
        motif: 'service',
        alt: 'Placeholder visual for Errands Service.',
        caption: 'Live project. Screenshot pending.',
      },
    ],
    liveUrl: 'https://errands-service.vercel.app',
    repoUrl: 'https://github.com/gavingav254/ERRANDS-SERVICE',
    caseStudy: [
      {
        heading: 'Two users, one system',
        body: [
          'Most campus tools are built for one side. This one has to serve two: a student who wants a request placed quickly, and a runner who needs a queue they can work through. The interface split reflects that, and the shared state between the two is the interesting part of the build.',
        ],
      },
      {
        heading: 'Maps and logistics',
        body: [
          'Tracking is built on Leaflet, which keeps the map layer lightweight and avoids a proprietary dependency. The Gemini integration sits on the logistics side, where it is used to optimise how errands are handled.',
        ],
      },
      {
        heading: 'What it demonstrates',
        body: [
          'A working full-stack-shaped web application: authentication, two role-based interfaces, a third-party map library, an AI integration and a production deployment. It is the clearest example here of an idea taken from concept to a live URL.',
        ],
      },
    ],
  },
  {
    slug: 'kilimo-trust',
    index: '07',
    name: 'KILIMO TRUST',
    tagline: 'A voice-first, offline-capable PWA that checks fertiliser compliance before a farmer applies it.',
    category: 'AI / AgriTech / Voice-first PWA',
    disciplines: ['AI', 'Web'],
    status: 'prototype',
    statusNote:
      'Prototype built for the Kenya AI Challenge – AgriFin Track. The repository README still carries placeholder demo links, so there is no public deployment to link.',
    summary:
      'A voice-first, offline-capable progressive web app that lets smallholder farmers verify fertiliser compliance with EU export regulations before application, using a knowledge graph, vision and speech.',
    problem:
      'Smallholder organic farmers in Kenya risk having an entire harvest rejected at EU borders because of contaminants hidden in locally available fertiliser. Labels are technical, the risk is invisible until it is too late, and a rejected harvest means lost income and loan defaults.',
    solution:
      'Scan a fertiliser label with the camera or speak its name, analyse the ingredients against EU regulations through a knowledge graph, and return plain-language voice advice in Swahili, Kikuyu, Dholuo or Kalenjin, along with an export-readiness score.',
    implemented: [
      'Label capture by camera or spoken name',
      'Ingredient analysis against EU regulations through a Neo4j knowledge graph',
      'Plain-language voice advice in Swahili, Kikuyu, Dholuo and Kalenjin',
      'Export-readiness scoring intended to support creditworthiness with SACCOs',
    ],
    proposed: [
      'Public deployment with a live demo',
      'Escalation of uncertain cases to human experts',
      'Wider language and crop coverage',
    ],
    stack: ['Neo4j', 'Featherless AI', 'Masumi', 'Lovable', 'Progressive Web App'],
    media: [
      {
        kind: 'placeholder',
        motif: 'assistant',
        alt: 'Placeholder visual for Kilimo Trust: prototype with no published screenshots.',
        caption: 'Prototype. No public demo or screenshots published yet.',
      },
    ],
    repoUrl: 'https://github.com/gavingav254/KILIMO-TRUST',
    caseStudy: [
      {
        heading: 'The problem is invisible until it is expensive',
        body: [
          'A farmer cannot read a chemical name off a label and know whether it will cost them a harvest at the border. The information exists in regulations; the gap is translation, both into plain language and into the languages people actually speak.',
        ],
      },
      {
        heading: 'How it is put together',
        body: [
          'Neo4j holds the relationships between substances, EU regulations, risk levels and safe alternatives. Featherless AI handles the perception layer — reading labels, translating jargon and generating voice notes. Masumi orchestrates the workflow and risk scoring, and Lovable provides the interface.',
        ],
      },
      {
        heading: 'Where it stands',
        body: [
          'This was built as a challenge prototype. The repository is public and the README documents the architecture, but the demo links in it are still placeholders, so there is nothing to open in a browser yet.',
        ],
      },
    ],
  },
  {
    slug: 'm-bima',
    index: '08',
    name: 'M-BIMA',
    tagline: 'A multimodal agent that predicts when an M-Pesa agent float will run out, for Nairobi kiosk owners.',
    category: 'AI / Fintech / Multimodal agent',
    disciplines: ['AI'],
    status: 'prototype',
    statusNote:
      'Hackathon prototype (Build with Gemma: GDG on Campus UoN), delivered as a Colab notebook with generated demo images.',
    summary:
      'An AI agent that reads M-Pesa receipts, supplier confirmations, handwritten stock notebooks and float app screenshots, then predicts when float will run out and speaks alerts in Swahili.',
    problem:
      'Nairobi kiosk owners are often also M-Pesa agents, so their money lives in two places at once: business cash and float. Existing tools treat those as separate users, leaving owners without a clear answer to a simple question — am I net positive, or about to hit zero?',
    solution:
      'A multimodal agent that extracts structured data from four kinds of images a kiosk owner already has, combines them into unified financial metrics, predicts float exhaustion, detects anomalies and delivers spoken Swahili alerts.',
    implemented: [
      'Vision extraction from four image types: customer receipts, supplier confirmations, stock notebooks and float screenshots',
      'Agent core combining inputs to calculate burn rate and predict float exhaustion',
      'Swahili voice alerts for accessibility',
      'Dashboard with a burn graph and CSV ledger output',
    ],
    proposed: [
      'A deployed application rather than a notebook',
      'Real data sources instead of generated demo images',
      'Direct integration with M-Pesa data where possible',
    ],
    stack: ['Gemma 4 (open model)', 'Python', 'Jupyter / Colab', 'gTTS', 'Vision extraction'],
    media: [
      {
        kind: 'placeholder',
        motif: 'marketplace',
        alt: 'Placeholder visual for M-Bima: notebook prototype with no published screenshots.',
        caption: 'Notebook prototype. The demo runs in Colab rather than a deployed app.',
      },
    ],
    repoUrl: 'https://github.com/gavingav254/M-Bima',
    links: [
      {
        label: 'Notebook demo (Colab)',
        url: 'https://colab.research.google.com/drive/1gzFbfFZOduFv3IPd7jfw3oTHsdJXHRtN?usp=sharing',
      },
    ],
    caseStudy: [
      {
        heading: 'One person, two ledgers',
        body: [
          'The insight behind M-Bima is that a kiosk owner and an M-Pesa agent are the same person, but every tool treats them as two. Unifying the two ledgers is what makes a float prediction meaningful.',
        ],
      },
      {
        heading: 'Vision as the input layer',
        body: [
          'Rather than asking for spreadsheets, the agent reads what the owner already has: receipts, confirmations, notebooks and screenshots. A vision model turns those into structured JSON, the agent core computes burn rate and predicts exhaustion, and a voice layer returns alerts in Swahili.',
        ],
      },
      {
        heading: 'What it is and is not',
        body: [
          'It is a hackathon prototype that runs in a Colab notebook against generated demo images. The prediction logic and the interface exist; a deployed product with real data does not.',
        ],
      },
    ],
  },
];

export const projectStatuses = [
  'concept',
  'research',
  'prototype',
  'in-development',
  'functional',
  'deployed',
  'archived',
] as const;

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
