import type { Experiment } from '@/types';

/**
 * THE LAB. Add an experiment here and it appears in the 3D explorer, the accessible list
 * and the assistant's knowledge. `findings` should stay honest: open questions are welcome,
 * measured results are only welcome if they were actually measured.
 */
export const experiments: Experiment[] = [
  {
    id: 'voice-loop',
    title: 'Voice-first conversation loop',
    objective: 'Find out what makes a spoken AI loop feel like a conversation instead of a walkie-talkie.',
    description:
      'A study of the loop behind ULTRON: speech in, model, speech out. The interesting variables are not model quality but latency, turn-taking and what happens when the recogniser is wrong.',
    technologies: ['Python', 'Flask', 'Groq API', 'Speech recognition', 'Text-to-speech'],
    status: 'in-progress',
    findings: [
      'Open question: how much of perceived quality comes from response latency rather than the model?',
      'Open question: what is the smallest conversation context that still feels coherent?',
      'Failure mode to design for: the assistant confidently answering a misheard question.',
    ],
    related: ['prompt-structures', 'agentic-workflows'],
  },
  {
    id: 'prompt-structures',
    title: 'Prompt structures that hold their shape',
    objective: 'Work out which instruction patterns keep a model inside a defined role across a long exchange.',
    description:
      'A running set of prompt experiments: how to state a role, how to bound what a model may claim, and how to make it say "I do not know" without becoming useless.',
    technologies: ['Prompt engineering', 'LLM behaviour', 'System instructions'],
    status: 'exploring',
    findings: [
      'Open question: do explicit refusal rules make answers worse on the questions the model can answer?',
      'Direction: supply structured facts instead of asking the model to recall them.',
    ],
    related: ['voice-loop', 'model-behaviour'],
  },
  {
    id: 'agentic-workflows',
    title: 'Agentic workflow sketches',
    objective: 'Understand how planning, tool calls and hand-offs fit together before building anything large.',
    description:
      'Small workflow sketches where a model decides which step runs next: classify, call a tool, check the result, escalate. Deliberately small, because the failure modes multiply quickly.',
    technologies: ['AI orchestration', 'Tool calling', 'n8n', 'Python'],
    status: 'exploring',
    findings: [
      'Open question: where should a deterministic workflow end and a model decision begin?',
      'Direction: keep the model on the routing decision and keep the work itself deterministic.',
    ],
    related: ['automation-prototypes', 'voice-loop'],
  },
  {
    id: 'automation-prototypes',
    title: 'API-driven automation prototypes',
    objective: 'Remove repetitive steps between services so work happens without being babysat.',
    description:
      'Prototypes that connect webhooks and REST APIs into multi-step pipelines: an event arrives, data is normalised, a decision is made and the result is delivered somewhere useful.',
    technologies: ['n8n', 'REST APIs', 'Webhooks', 'Automation'],
    status: 'in-progress',
    findings: [
      'Open question: how much error handling belongs in the workflow versus the services it calls?',
      'Direction: idempotency first — a retried step should not create a second side effect.',
    ],
    related: ['agentic-workflows'],
  },
  {
    id: 'language-design',
    title: 'Language design notes',
    objective: 'Learn language design by doing it: philosophy, specification, syntax experiments, interpreter.',
    description:
      'The research thread behind VYRA. Syntax decisions are tested by writing small programs and judging how they read, before any interpreter work begins.',
    technologies: ['Language design', 'Python', 'Interpreters', 'Specification writing'],
    status: 'exploring',
    findings: [
      'Open question: which syntax choices survive contact with real edge cases?',
      'Direction: write the specification before the parser, so the design is reviewable.',
    ],
    related: ['creative-coding'],
  },
  {
    id: 'interactive-web',
    title: 'Interactive web experiments',
    objective: 'Treat the browser as a place for three-dimensional interfaces that stay usable for everyone.',
    description:
      'The thread this portfolio belongs to: WebGL scenes, scroll-driven motion, and the accessibility work that keeps them from becoming decoration. Every 3D interaction here has a keyboard alternative.',
    technologies: ['Three.js', 'React Three Fiber', 'GSAP', 'TypeScript', 'Accessibility'],
    status: 'in-progress',
    findings: [
      'WebGL is not guaranteed: a scene needs a fallback that still tells the story.',
      'Open question: how much motion is enough before it starts costing comprehension?',
    ],
    related: ['creative-coding'],
    demoUrl: '/#home',
  },
  {
    id: 'creative-coding',
    title: 'Creative coding studies',
    objective: 'Explore generative form, particles and light as a way to think about systems visually.',
    description:
      'Small studies in procedural geometry, particle fields and lighting, used to understand how simple rules produce complex-looking results.',
    technologies: ['Three.js', 'Generative geometry', 'Shaders', 'Canvas'],
    status: 'exploring',
    findings: [
      'Direction: constrain the palette and let motion carry the expression.',
      'Open question: what is the cheapest visual that still reads as intentional?',
    ],
    related: ['interactive-web', 'language-design'],
  },
  {
    id: 'model-behaviour',
    title: 'Model behaviour comparisons',
    objective: 'See how different models handle the same task, rather than trusting a single benchmark.',
    description:
      'Running identical tasks across models and comparing what actually differs: structure, hedging, refusal behaviour, and how much instruction they ignore.',
    technologies: ['LLM evaluation', 'Prompt design', 'Notebooks'],
    status: 'exploring',
    findings: [
      'Open question: how much of a "better" answer is style rather than substance?',
      'Direction: compare outputs against a written rubric instead of impressions.',
    ],
    related: ['prompt-structures'],
  },
];

export function getExperiment(id: string): Experiment | undefined {
  return experiments.find((experiment) => experiment.id === id);
}
