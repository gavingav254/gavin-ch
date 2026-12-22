import { describe, expect, it } from 'vitest';
import { articles } from '../src/data/articles';
import { experiments } from '../src/data/experiments';
import { navigation, profile } from '../src/data/profile';
import { projects, projectStatuses } from '../src/data/projects';
import { allSkills, skillCategories, skillLevels } from '../src/data/skills';
import type { SkillLevel } from '../src/types';

describe('profile', () => {
  it('keeps the brand and positioning exact', () => {
    expect(profile.brand).toBe('GAVIN.CH');
    expect(profile.headline).toBe('AI ENGINEER. BUILDER. CREATIVE TECHNOLOGIST.');
    expect(profile.seo.title).toBe('Gavin Chesebe | AI Engineer & Creative Technologist');
    expect(profile.siteUrl).toBe('https://gavinchesebe.vercel.app');
  });

  it('states the education that is actually verified', () => {
    expect(profile.education.institution).toBe('University of Embu');
    expect(profile.education.degree).toBe("Bachelor's degree in Communication and Media");
    expect(profile.education.expectedGraduation).toBe('2029');
  });

  it('does not claim employment availability unless it is explicitly switched on', () => {
    const { availability } = profile;
    if (!availability.openToEmployment) {
      expect(availability.label.toLowerCase()).not.toMatch(/open to (work|roles|opportunities|employment)/);
      expect(availability.label.toLowerCase()).not.toMatch(/available for hire/);
    }
  });

  it('exposes contact routes that are real links', () => {
    expect(profile.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(profile.github.url).toMatch(/^https:\/\/github\.com\//);
    expect(profile.linkedin.url).toMatch(/^https:\/\/(www\.)?linkedin\.com\//);
  });

  it('has the six navigation sections in order', () => {
    expect(navigation.map((item) => item.label)).toEqual([
      'HOME',
      'ABOUT',
      'WORK',
      'LAB',
      'WRITING',
      'CONTACT',
    ]);
  });
});

describe('projects', () => {
  it('uses unique slugs and indexes', () => {
    expect(new Set(projects.map((project) => project.slug)).size).toBe(projects.length);
    expect(new Set(projects.map((project) => project.index)).size).toBe(projects.length);
  });

  it('only uses known statuses', () => {
    for (const project of projects) {
      expect(projectStatuses).toContain(project.status);
    }
  });

  it('never marks a project deployed without a live URL', () => {
    for (const project of projects) {
      if (project.status === 'deployed') {
        expect(project.liveUrl, `${project.name} is deployed but has no live URL`).toMatch(/^https:\/\//);
      }
    }
  });

  it('separates what exists from what is proposed', () => {
    for (const project of projects) {
      expect(project.statusNote.length).toBeGreaterThan(0);
      expect(Array.isArray(project.implemented)).toBe(true);
      expect(Array.isArray(project.proposed)).toBe(true);
    }
  });

  it('only links out over https', () => {
    for (const project of projects) {
      for (const url of [project.liveUrl, project.repoUrl, ...(project.links?.map((link) => link.url) ?? [])]) {
        if (url) expect(url).toMatch(/^https:\/\//);
      }
    }
  });
});

describe('capabilities', () => {
  it('uses qualitative levels only', () => {
    const allowed = Object.keys(skillLevels) as SkillLevel[];
    for (const skill of allSkills) {
      expect(allowed).toContain(skill.level);
      expect(skill.note.length).toBeGreaterThan(0);
    }
  });

  it('has the five capability categories', () => {
    expect(skillCategories).toHaveLength(5);
  });

  it('contains no fabricated percentages or years of experience', () => {
    const text = JSON.stringify(skillCategories);
    expect(text).not.toMatch(/\d+\s*%/);
    expect(text.toLowerCase()).not.toMatch(/\d+\+?\s*years? (of )?experience/);
  });
});

describe('lab', () => {
  it('uses unique ids and resolves every related study', () => {
    const ids = new Set(experiments.map((experiment) => experiment.id));
    expect(ids.size).toBe(experiments.length);

    for (const experiment of experiments) {
      for (const related of experiment.related) {
        expect(ids.has(related), `${experiment.id} points at unknown study ${related}`).toBe(true);
      }
    }
  });

  it('records findings without presenting them as measured results', () => {
    for (const experiment of experiments) {
      expect(experiment.findings.length).toBeGreaterThan(0);
      expect(JSON.stringify(experiment.findings)).not.toMatch(/\d+(\.\d+)?\s*%/);
    }
  });
});

describe('writing', () => {
  it('does not present planned pieces as published', () => {
    for (const article of articles) {
      if (article.status !== 'published') {
        expect(article.publishedAt).toBeUndefined();
        expect(article.body).toBeUndefined();
      }
      if (article.status === 'external') {
        expect(article.externalUrl).toMatch(/^https:\/\//);
      }
    }
  });

  it('uses unique slugs', () => {
    expect(new Set(articles.map((article) => article.slug)).size).toBe(articles.length);
  });
});
