import type { SkillCategory, SkillLevel } from '@/types';

/**
 * Levels are qualitative and self-assessed. There are deliberately no percentages
 * and no years of experience anywhere in this file.
 *
 * practising - used in something that exists
 * exploring  - actively learning and experimenting with it
 * conceptual - understands the ideas, not yet building with it
 */
export const skillLevels: Record<SkillLevel, { label: string; description: string }> = {
  practising: {
    label: 'In practice',
    description: 'Used in something that exists — a project, a workflow or a piece of shipped work.',
  },
  exploring: {
    label: 'Exploring',
    description: 'Actively learning and experimenting with it. Real use, but still deepening.',
  },
  conceptual: {
    label: 'Conceptual',
    description: 'Working with the ideas and reading the architecture, not building with it yet.',
  },
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'ai',
    title: 'AI & Intelligent Systems',
    summary: 'Language models as a component inside real applications, not as a demo.',
    skills: [
      {
        name: 'Generative AI',
        level: 'practising',
        note: 'The core of ULTRON and of the AI-assisted way I build.',
      },
      {
        name: 'LLM-based applications',
        level: 'practising',
        note: 'ULTRON pairs a Groq-hosted model with voice input and a Flask service layer.',
      },
      {
        name: 'AI integration',
        level: 'practising',
        note: 'Connecting model APIs into Python services and web applications — Gemini in Errands Service, Groq in ULTRON.',
      },
      {
        name: 'Prompt engineering',
        level: 'practising',
        note: 'Designing and testing instructions that keep model output usable and inside a defined role.',
      },
      {
        name: 'AI-assisted development',
        level: 'practising',
        note: 'Used throughout this portfolio and other builds to move from idea to working code faster.',
      },
      {
        name: 'AI orchestration',
        level: 'exploring',
        note: 'Experimenting with how models, tools and prompts chain together into a workflow.',
      },
    ],
  },
  {
    id: 'software',
    title: 'Software Development',
    summary: 'Python backends, web applications and the tools that keep the work reproducible.',
    skills: [
      {
        name: 'Python',
        level: 'practising',
        note: 'Primary language for backends and experiments, including ULTRON and notebook-based AI work.',
      },
      {
        name: 'Flask',
        level: 'practising',
        note: 'Serves the API layer in ULTRON.',
      },
      {
        name: 'Web application development',
        level: 'practising',
        note: 'Errands Service is a deployed example: authentication, role-based views, maps and an AI integration.',
      },
      {
        name: 'API integration',
        level: 'practising',
        note: 'Groq, Gemini, speech services, maps and payment APIs.',
      },
      {
        name: 'Git & GitHub',
        level: 'practising',
        note: 'Version control and public repositories for everything I build.',
      },
      {
        name: 'React & TypeScript',
        level: 'exploring',
        note: 'This portfolio is a deliberate learning ground for React, TypeScript, Three.js and motion design.',
      },
    ],
  },
  {
    id: 'automation',
    title: 'Automation',
    summary: 'Turning repeated manual steps into workflows that run without supervision.',
    skills: [
      {
        name: 'Workflow automation',
        level: 'practising',
        note: 'Designing automations that connect services and remove repetitive steps.',
      },
      {
        name: 'API-driven workflows',
        level: 'practising',
        note: 'Chaining webhooks and REST APIs so one event can trigger a sequence of work.',
      },
      {
        name: 'n8n',
        level: 'exploring',
        note: 'Building and testing multi-step workflows; still deepening the toolset.',
      },
      {
        name: 'AI agents & orchestration concepts',
        level: 'conceptual',
        note: 'Studying how agents plan, call tools and hand work off to each other.',
      },
    ],
  },
  {
    id: 'creation',
    title: 'Digital Creation',
    summary: 'Fast paths from idea to something you can click.',
    skills: [
      {
        name: 'Rapid prototyping',
        level: 'practising',
        note: 'Moving from an idea to a clickable or working build quickly, then deciding what deserves to survive.',
      },
      {
        name: 'Lovable',
        level: 'exploring',
        note: 'AI-assisted app scaffolding for fast concept builds, used in the Kilimo Trust prototype.',
      },
      {
        name: 'Google AI Studio',
        level: 'exploring',
        note: 'Prompt and prototype workspace for model experiments.',
      },
      {
        name: 'UI/UX experimentation',
        level: 'exploring',
        note: 'Testing layouts, motion and interaction patterns — this portfolio is the current canvas.',
      },
      {
        name: 'Digital product development',
        level: 'exploring',
        note: 'Taking concepts such as Sharely, Moovio and Campus Eats from idea to structured product thinking.',
      },
    ],
  },
  {
    id: 'communication',
    title: 'Communication',
    summary: 'The degree I am studying, and the part of the work that decides whether anything lands.',
    skills: [
      {
        name: 'Media & communication',
        level: 'practising',
        note: 'Second-year focus at the University of Embu.',
      },
      {
        name: 'Technical writing',
        level: 'practising',
        note: 'Explaining systems, decisions and trade-offs in writing — READMEs, documentation and specs.',
      },
      {
        name: 'Digital storytelling',
        level: 'practising',
        note: 'Framing ideas for people, which is what most product work actually is.',
      },
      {
        name: 'Research & content development',
        level: 'practising',
        note: 'Gathering sources, testing claims and turning findings into usable content.',
      },
    ],
  },
];

export const allSkills = skillCategories.flatMap((category) =>
  category.skills.map((skill) => ({ ...skill, category: category.title, categoryId: category.id })),
);
