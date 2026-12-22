import type { Article } from '@/types';

/**
 * MENTALIST — A Thousand Ways To Be Human.
 *
 * Nothing is published yet, so nothing here claims to be. Every entry is a planned piece:
 * `status` stays 'planned' until there is a real article, at which point set `status`,
 * `publishedAt`, `readingTimeMinutes` and `body`. External pieces use status 'external'
 * with an `externalUrl`.
 */
export const articles: Article[] = [
  {
    slug: 'interfaces-that-talk-back',
    title: 'Why We Trust Interfaces That Talk Back',
    subtitle: 'What conversational systems borrow from human conversation, and what they get wrong.',
    category: 'Human-AI interaction',
    themes: ['Human-AI interaction', 'Technology and society', 'Cognitive psychology'],
    status: 'planned',
    excerpt:
      'A planned essay on the moment a system stops being a tool and starts being a conversation partner — and the expectations we bring with us when it does.',
    outline: [
      'The shift from command interfaces to conversational ones',
      'What people project onto a system that speaks in the first person',
      'Trust, disclosure and the cost of a wrong answer',
      'Designing for the moment the system says "I do not know"',
    ],
  },
  {
    slug: 'the-shape-of-a-good-question',
    title: 'The Shape of a Good Question',
    subtitle: 'Questions as a cognitive tool, and why some of them change what we can notice.',
    category: 'Cognitive psychology',
    themes: ['Cognitive psychology', 'Philosophy of mind'],
    status: 'planned',
    excerpt:
      'A planned essay on how the form of a question constrains the answer, in research, in interviews and in the prompts we write for models.',
    outline: [
      'How a question frames its own answer space',
      'Open versus closed questions in research and conversation',
      'Prompt design as question design',
      'Practices for asking better questions of people and of systems',
    ],
  },
  {
    slug: 'what-automation-quietly-changes',
    title: 'What Automation Quietly Changes',
    subtitle: 'The work does not disappear. It moves.',
    category: 'Technology and society',
    themes: ['Technology and society', 'Human behaviour'],
    status: 'planned',
    excerpt:
      'A planned essay on what happens to a task, and to the person who used to do it, when it becomes a workflow.',
    outline: [
      'The difference between automating a task and automating a responsibility',
      'Where judgement goes when the routine disappears',
      'Who maintains the pipeline, and what they need to know',
      'Small automations, and why they change habits faster than big ones',
    ],
  },
  {
    slug: 'notes-on-being-understood',
    title: 'Notes on Being Understood',
    subtitle: 'Communication is not transmission. It is what survives the other person.',
    category: 'Relationships',
    themes: ['Relationships', 'Social psychology', 'Psychology'],
    status: 'planned',
    excerpt:
      'A planned essay on the gap between what we say and what is heard, and what that gap means for the systems we build to carry messages.',
    outline: [
      'Why clarity is a property of the listener, not the speaker',
      'Context, assumption and the cost of filling in blanks',
      'What interfaces can learn from miscommunication',
      'Listening as an engineering skill',
    ],
  },
  {
    slug: 'attention-as-a-design-material',
    title: 'Attention as a Design Material',
    subtitle: 'Interfaces do not just use attention. They shape it.',
    category: 'Philosophy of mind',
    themes: ['Philosophy of mind', 'Cognitive psychology', 'Technology and society'],
    status: 'planned',
    excerpt:
      'A planned essay on treating attention as something a design spends rather than something it captures.',
    outline: [
      'Attention as a scarce resource and as a perceptual filter',
      'What motion and interruption do to comprehension',
      'Designing calm: hierarchy, negative space and restraint',
      'The ethics of persuasive interfaces',
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
