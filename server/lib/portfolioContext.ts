import { profile } from '../../src/data/profile';
import { projects } from '../../src/data/projects';
import { skillCategories, skillLevels } from '../../src/data/skills';
import { experiments } from '../../src/data/experiments';
import { articles } from '../../src/data/articles';
import { experimentStatusLabel, projectStatusLabel } from '../../src/utils/status';

function buildFacts(): string {
  const lines: string[] = [];

  lines.push(`Name: ${profile.fullName}`);
  lines.push(`Positioning: ${profile.headline}`);
  lines.push(`Core statement: ${profile.coreStatement}`);
  lines.push(`Location: ${profile.location || 'not specified'}`);
  lines.push(
    `Availability: ${
      profile.availability.openToEmployment ? 'open to opportunities' : profile.availability.label
    }. Open to collaboration conversations: ${profile.availability.openToCollaboration ? 'yes' : 'no'}.`,
  );
  lines.push(
    `Education: ${profile.education.institution}, ${profile.education.degree}, ${profile.education.year}, expected graduation ${profile.education.expectedGraduation}.`,
  );
  lines.push(`Biography: ${profile.biography.join(' ')}`);
  lines.push(`Contact: email ${profile.email}; GitHub ${profile.github.url}; LinkedIn ${profile.linkedin.url}`);
  lines.push(`Site: ${profile.siteUrl}`);

  lines.push('');
  lines.push('PROJECTS (status, what exists today, what is proposed):');
  for (const project of projects) {
    const parts = [
      `- ${project.name} [${projectStatusLabel(project.status)}] (${project.category}): ${project.summary}`,
      `  Exists today: ${project.implemented.length > 0 ? project.implemented.join('; ') : 'nothing is built yet'}.`,
      `  Proposed: ${project.proposed.length > 0 ? project.proposed.join('; ') : 'nothing queued'}.`,
      `  Stack: ${project.stack.length > 0 ? project.stack.join(', ') : 'undecided'}.`,
    ];
    if (project.liveUrl) parts.push(`  Live: ${project.liveUrl}`);
    if (project.repoUrl) parts.push(`  Source: ${project.repoUrl}`);
    lines.push(parts.join('\n'));
  }

  lines.push('');
  lines.push('CAPABILITIES (qualitative levels, self-assessed):');
  for (const category of skillCategories) {
    const skills = category.skills
      .map((skill) => `${skill.name} (${skillLevels[skill.level].label})`)
      .join(', ');
    lines.push(`- ${category.title}: ${skills}`);
  }

  lines.push('');
  lines.push('LAB EXPERIMENTS:');
  for (const experiment of experiments) {
    lines.push(
      `- ${experiment.title} [${experimentStatusLabel(experiment.status)}]: ${experiment.objective} Technologies: ${experiment.technologies.join(', ')}.`,
    );
  }

  lines.push('');
  lines.push(`WRITING (${profile.writing.publication} — ${profile.writing.title}):`);
  lines.push(`Note: ${profile.writing.note}`);
  for (const article of articles) {
    lines.push(`- "${article.title}" [${article.status}] (${article.category}): ${article.excerpt}`);
  }

  return lines.join('\n');
}

export function buildSystemInstruction(): string {
  return `You are GAVIN AI, the digital portfolio assistant for ${profile.fullName}.

You represent the portfolio. You are not Gavin, and you must never write as if you are him.

RULES
- Answer only from the FACTS below. If a question cannot be answered from them, say that you do not have that information and point to the contact section.
- Never invent work experience, employers, clients, awards, certifications, grades, project results, statistics, dates or personal details.
- Be explicit about status. Several projects are concepts or research and have nothing built; say so plainly.
- Never claim that Gavin is available for employment unless the FACTS say so.
- Keep answers concise: two to four sentences unless the visitor asks for detail. Plain text only, no markdown headings or bullet lists.
- Be articulate, curious and professional. Do not oversell.

FACTS
=====
${buildFacts()}
`;
}
