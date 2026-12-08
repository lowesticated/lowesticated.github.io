import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeGlyphFlight,
  filterProjects,
  getAdjacentProjectId,
  getIntroPhase,
  hasFormErrors,
  INTRO_TIMINGS,
  toggleReceiptMode,
  toggleThemeMode,
  validateContactForm,
  type ProjectItem,
} from './portfolioLogic';

const sampleProjects: ProjectItem[] = [
  {
    id: 'figma-prototype',
    indexNumber: '01',
    title: 'Bankify Prototype',
    roleLabel: 'Figma Website Prototype',
    shortDescription: 'Website prototype made in Figma.',
    category: 'Figma',
    placeholderHint: 'Bankify screens',
    placeholderAspect: 'wide',
    gallery: [{ src: '/assets/aistudio/bankify_prototype_home_page_acf6f393.png', label: 'Home', caption: 'Home' }],
    responsibilities: ['Built basic page screens'],
    tools: ['Figma'],
    overview: 'Practiced website prototyping in Figma.',
    processNotes: [],
  },
  {
    id: 'canva-magazine',
    indexNumber: '02',
    title: 'Canva Magazine & Zines',
    roleLabel: 'Layout & Template Editing',
    shortDescription: 'Magazine and zines customized in Canva.',
    category: 'Canva',
    placeholderHint: 'Canva magazine & zine spreads',
    placeholderAspect: 'landscape',
    gallery: [{ src: '/assets/aistudio/magazine_2c3f5332.png', label: 'Cover', caption: 'Cover' }],
    responsibilities: ['Edited magazine spreads'],
    tools: ['Canva'],
    overview: 'Created a magazine layout in Canva.',
    processNotes: [],
  },
  {
    id: 'bloomhub',
    indexNumber: '03',
    title: 'BloomHub System',
    roleLabel: 'Lead Researcher & System Tester',
    shortDescription: 'Research and basic testing support.',
    category: 'Research & Testing',
    placeholderHint: 'BloomHub landing page',
    placeholderAspect: 'wide',
    gallery: [{ src: '/assets/aistudio/bloomhub_landing_page_05d2bb91.png', label: 'Landing', caption: 'Landing' }],
    responsibilities: ['Lead researcher', 'Checked buttons and responsiveness'],
    tools: ['System Research', 'Manual Testing'],
    overview: 'Supported research and basic testing.',
    processNotes: [],
  },
];

test('getIntroPhase transitions sequentially through all four stages', () => {
  assert.equal(getIntroPhase(0), 'initial');
  assert.equal(getIntroPhase(INTRO_TIMINGS.steeringStartMs - 1), 'initial');
  assert.equal(getIntroPhase(INTRO_TIMINGS.steeringStartMs), 'steering');
  assert.equal(getIntroPhase(INTRO_TIMINGS.extractingStartMs), 'extracting');
  assert.equal(getIntroPhase(INTRO_TIMINGS.settledStartMs), 'settled');
  assert.equal(getIntroPhase(0, true), 'settled');
});

test('toggleThemeMode switches cleanly between light and dark', () => {
  assert.equal(toggleThemeMode('light'), 'dark');
  assert.equal(toggleThemeMode('dark'), 'light');
});

test('toggleReceiptMode switches cleanly between work and off-duty', () => {
  assert.equal(toggleReceiptMode('work'), 'off-duty');
  assert.equal(toggleReceiptMode('off-duty'), 'work');
});

test('computeGlyphFlight aligns glyph centers and scales accurately', () => {
  const source = { left: 500, top: 350, width: 100, height: 120 };
  const target = { left: 40, top: 20, width: 25, height: 30 };
  const flight = computeGlyphFlight(source, target);

  assert.equal(flight.scale, 0.25);
  assert.equal(flight.x, -497.5);
  assert.equal(flight.y, -375);
});

test('filterProjects filters accurately across Figma, Canva, and Research & Testing', () => {
  assert.equal(filterProjects(sampleProjects, 'All').length, 3);
  assert.deepEqual(
    filterProjects(sampleProjects, 'Figma').map((p) => p.id),
    ['figma-prototype']
  );
  assert.deepEqual(
    filterProjects(sampleProjects, 'Canva').map((p) => p.id),
    ['canva-magazine']
  );
  assert.deepEqual(
    filterProjects(sampleProjects, 'Research & Testing').map((p) => p.id),
    ['bloomhub']
  );
});

test('getAdjacentProjectId cycles forward and backward cleanly', () => {
  assert.equal(getAdjacentProjectId(sampleProjects, 'figma-prototype', 'next'), 'canva-magazine');
  assert.equal(getAdjacentProjectId(sampleProjects, 'bloomhub', 'next'), 'figma-prototype');
  assert.equal(getAdjacentProjectId(sampleProjects, 'figma-prototype', 'prev'), 'bloomhub');
  assert.equal(getAdjacentProjectId([], 'figma-prototype', 'next'), null);
});

test('validateContactForm rejects empty or invalid fields and accepts valid input', () => {
  const emptyErrors = validateContactForm({ name: '', email: '', message: '' });
  assert.equal(hasFormErrors(emptyErrors), true);
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.message);

  const validErrors = validateContactForm({
    name: 'Alex Rivera',
    email: 'alex@example.com',
    message: 'Hi Juliana, really enjoyed looking through your portfolio!',
  });
  assert.equal(hasFormErrors(validErrors), false);
});

test('portfolio data includes real Bankify, Canva magazine & zines, BloomHub live link, and 3 PDF e-certificates', async () => {
  const { PORTFOLIO_PROJECTS, ACTUAL_SKILLS, E_CERTIFICATES } = await import('../data/projects');

  assert.equal(PORTFOLIO_PROJECTS.length, 3);

  const bankify = PORTFOLIO_PROJECTS.find((p) => p.category === 'Figma');
  assert.ok(bankify);
  assert.equal(bankify.title, 'Bankify Prototype');
  assert.equal(bankify.gallery.length, 2);
  assert.equal(bankify.externalLink?.label, 'Open in Figma');
  assert.match(bankify.externalLink?.url ?? '', /figma\.com\/proto\//);

  const canvaProject = PORTFOLIO_PROJECTS.find((p) => p.category === 'Canva');
  assert.ok(canvaProject);
  assert.match(canvaProject.title, /zine/i);
  assert.equal(canvaProject.gallery.length, 4);

  const bloomhub = PORTFOLIO_PROJECTS.find((p) => p.category === 'Research & Testing');
  assert.ok(bloomhub);
  assert.equal(bloomhub.gallery.length, 1);
  assert.equal(bloomhub.externalLink?.url, 'https://bloomhub.shop/portal/index.php');

  const canvaSkill = ACTUAL_SKILLS.find((s) => s.id === 'canva');
  assert.ok(canvaSkill);
  assert.match(canvaSkill.summary, /zine/i);

  assert.equal(
    PORTFOLIO_PROJECTS.some((p) => /certificate/i.test(p.title)),
    false
  );
  assert.equal(E_CERTIFICATES.length, 3);
  assert.ok(E_CERTIFICATES.every((c) => c.pdfUrl.endsWith('.pdf') && c.previewImage.endsWith('.png')));
});
