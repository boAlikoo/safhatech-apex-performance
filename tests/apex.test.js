import assert from 'node:assert/strict';
import { test } from 'node:test';
import { existsSync } from 'node:fs';
import { gym } from '../src/config/gym.js';
import { theme } from '../src/config/theme.js';
import { gallery } from '../src/data/gallery.js';
import { approach } from '../src/data/approach.js';
import { highlights } from '../src/data/highlights.js';
import { facilities } from '../src/data/facilities.js';
import { filterProjects, getProjectInquiry, projectMeta, projectTypes, typeKey, typeLabel } from '../src/utils/projects.js';

// Text values are { en, ar } objects with both languages filled in.
const bothLanguages = (value) => value && typeof value === 'object' && value.en?.trim() && value.ar?.trim();

const photoExists = (file) => existsSync(new URL('../src/assets/images/' + file, import.meta.url));

test('builds use the optional detail fields consistently', () => {
  for (const project of gallery) {
    for (const field of ['title', 'type', 'location', 'description']) {
      if (project[field] != null) assert.ok(bothLanguages(project[field]), project.id + ' ' + field);
    }
    if (project.year != null) assert.ok(Number.isInteger(project.year) && project.year > 1900 && project.year < 2100, project.id);
    // A description without a title would never be shown.
    if (project.description) assert.ok(project.title, project.id);
  }
  assert.equal(new Set(gallery.map(({ title }) => title.en)).size, gallery.length);
  // Projects of the same type use the same Arabic label, so the filter shows one button per type.
  for (const key of projectTypes(gallery)) {
    const labels = new Set(gallery.filter(({ type }) => typeKey(type) === key).map(({ type }) => type.ar));
    assert.equal(labels.size, 1, key);
  }
});

test('build filters and captions work, including photo-only gallery entries from the master', () => {
  const mixed = [
    { id: 'a', type: 'Performance', location: 'Beirut', year: 2025, title: 'A' },
    { id: 'b', type: 'Detailing', title: 'B' },
    { id: 'c', type: 'Performance', title: 'C' },
    { id: 'photo-only', file: 'x.webp', alt: 'Photo' },
  ];
  assert.deepEqual(projectTypes(mixed), ['Performance', 'Detailing']);
  assert.deepEqual(filterProjects(mixed, 'Performance').map(({ id }) => id), ['a', 'c']);
  assert.equal(filterProjects(mixed, '').length, 4);
  assert.equal(projectMeta(mixed[0]), 'Performance · Beirut · 2025');
  assert.equal(projectMeta(mixed[3]), '');
  const bilingual = { id: 'd', type: { en: 'Residential', ar: 'سكني' }, location: { en: 'Batroun', ar: 'البترون' }, year: 2023, title: { en: 'D', ar: 'د' } };
  assert.deepEqual(projectTypes([bilingual, ...mixed]), ['Residential', 'Performance', 'Detailing'], 'grouped by the English type');
  assert.equal(typeLabel([bilingual], 'Residential', 'ar'), 'سكني');
  assert.equal(projectMeta(bilingual, 'ar'), 'سكني · البترون · 2023');
  assert.deepEqual(filterProjects([bilingual, ...mixed], 'Residential').map(({ id }) => id), ['d']);
  assert.ok(projectTypes(gallery).length > 1, 'APEX shows more than one build type');
});

test('build inquiries name the build and stay a preview while the studio is a demo', () => {
  const draft = getProjectInquiry(gym, gallery[0]);
  assert.match(draft.message, new RegExp('^Project reference: ' + gallery[0].title.en));
  assert.ok(draft.message.includes(gym.inquiry.en));
  const arabic = getProjectInquiry(gym, gallery[0], { lang: 'ar', reference: 'المشروع المرجعي', closing: 'أنا مهتم بمشروع مشابه.' });
  assert.ok(arabic.message.startsWith('المشروع المرجعي: ' + gallery[0].title.ar));
  assert.ok(arabic.message.includes(gym.inquiry.ar));
  assert.equal(gym.demo, true);
  assert.equal(draft.url, null);
  const live = getProjectInquiry({ ...gym, demo: false, contacts: { whatsapp: '+961 70 000 000' } }, gallery[0]);
  assert.equal(new URL(live.url).pathname, '/96170000000');
});

test('workshop process data is complete and its photo exists', () => {
  assert.ok(bothLanguages(approach.title) && bothLanguages(approach.statement));
  assert.ok(approach.steps.length > 0);
  assert.equal(new Set(approach.steps.map(({ id }) => id)).size, approach.steps.length);
  for (const step of approach.steps) assert.ok(bothLanguages(step.title) && bothLanguages(step.description), step.id);
  if (approach.file) {
    assert.ok(bothLanguages(approach.alt));
    assert.ok(photoExists(approach.file), approach.file);
  }
});

test('"Why choose" highlights are complete, unique and free of invented statistics', () => {
  assert.ok(bothLanguages(highlights.title));
  assert.ok(Array.isArray(highlights.items));
  assert.equal(new Set(highlights.items.map(({ id }) => id)).size, highlights.items.length);
  for (const item of highlights.items) {
    assert.ok(bothLanguages(item.title) && bothLanguages(item.description), item.id);
    // Percentages and "500+ cars" style claims must come from the real client, not the demo.
    for (const lang of ['en', 'ar']) assert.doesNotMatch(item.title[lang] + ' ' + item.description[lang], /\d+\s*(%|\+)/, item.id);
  }
  if (highlights.file) {
    assert.ok(bothLanguages(highlights.alt));
    assert.ok(photoExists(highlights.file), highlights.file);
  }
  assert.equal(typeof gym.sections.highlights, 'boolean');
});

test('every service and build photo exists', () => {
  assert.equal(facilities.length, 4);
  for (const { file, alt, id } of [...facilities, ...gallery]) {
    assert.ok(bothLanguages(alt), id);
    assert.ok(photoExists(file), file);
  }
});

test('demo contact settings never point at a real phone or WhatsApp number', () => {
  assert.equal(gym.contacts.whatsapp, '');
  assert.equal(gym.contacts.phone, '');
  if (gym.contacts.directions) assert.match(gym.contacts.directions, /^https:\/\//);
  for (const key of ['red-dark', 'white', 'muted', 'ink-muted', 'line', 'paper-line', 'green']) assert.match(theme[key], /^#[0-9a-f]{6}$/i, key);
  assert.equal(theme.carbon.toUpperCase(), '#101114');
  assert.equal(theme.red.toUpperCase(), '#E32636');
});
