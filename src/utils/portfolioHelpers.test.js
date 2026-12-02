import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoUrl,
  filterProjectsByCategory,
  getCategoryCounts,
  getNextTheme
} from './portfolioHelpers.js';

const sampleProjects = [
  { id: '1', category: 'Computer Vision', title: 'Vision A' },
  { id: '2', category: 'NLP & LLMs', title: 'NLP B' },
  { id: '3', category: 'Computer Vision', title: 'Vision C' },
  { id: '4', category: 'Web & Tools', title: 'Web D' }
];

test('filterProjectsByCategory returns all projects for "All" or empty category', () => {
  assert.equal(filterProjectsByCategory(sampleProjects, 'All').length, 4);
  assert.equal(filterProjectsByCategory(sampleProjects, '').length, 4);
});

test('filterProjectsByCategory filters accurately by category name', () => {
  const vision = filterProjectsByCategory(sampleProjects, 'Computer Vision');
  assert.equal(vision.length, 2);
  assert.deepEqual(
    vision.map((p) => p.id),
    ['1', '3']
  );

  const nlp = filterProjectsByCategory(sampleProjects, 'NLP & LLMs');
  assert.equal(nlp.length, 1);
  assert.equal(nlp[0].id, '2');
});

test('getCategoryCounts computes counts for every category tab', () => {
  const counts = getCategoryCounts(sampleProjects, ['All', 'Computer Vision', 'NLP & LLMs', 'Web & Tools']);
  assert.deepEqual(counts, {
    All: 4,
    'Computer Vision': 2,
    'NLP & LLMs': 1,
    'Web & Tools': 1
  });
});

test('buildMailtoUrl encodes recipient, subject, and sender metadata safely', () => {
  const url = buildMailtoUrl({
    to: '2023200000621@seu.edu.bd',
    subject: 'Research Collaboration',
    senderName: 'Dr. Rahman',
    senderEmail: 'rahman@example.edu',
    body: 'Let us discuss the dataset.'
  });
  assert.ok(url.startsWith('mailto:2023200000621@seu.edu.bd?'));
  assert.ok(url.includes('subject=Research+Collaboration'));
  assert.ok(url.includes('Dr.+Rahman'));
});

test('getNextTheme toggles cleanly between dark and light', () => {
  assert.equal(getNextTheme('dark'), 'light');
  assert.equal(getNextTheme('light'), 'dark');
});
