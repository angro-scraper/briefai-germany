import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';
import {resolveGuideSource} from '../install-site/analytics-source.js';

const guide = await readFile(new URL('../install-site/jobcenter-hearing-letter/index.html', import.meta.url), 'utf8');
const home = await readFile(new URL('../install-site/en/index.html', import.meta.url), 'utf8');
const germanGuide = await readFile(new URL('../install-site/jobcenter-anhoerung-verstehen/index.html', import.meta.url), 'utf8');
const sitemap = await readFile(new URL('../install-site/sitemap.xml', import.meta.url), 'utf8');

test('English Jobcenter hearing guide is discoverable and has reciprocal language links', () => {
  assert.match(guide, /<html lang="en">/);
  assert.match(guide, /rel="canonical" href="https:\/\/briefai\.salvesca\.com\/jobcenter-hearing-letter\/"/);
  assert.match(guide, /hreflang="de" href="https:\/\/briefai\.salvesca\.com\/jobcenter-anhoerung-verstehen\/"/);
  assert.match(germanGuide, /hreflang="en" href="https:\/\/briefai\.salvesca\.com\/jobcenter-hearing-letter\/"/);
  assert.match(home, /href="\/jobcenter-hearing-letter\/"/);
  assert.match(sitemap, /https:\/\/briefai\.salvesca\.com\/jobcenter-hearing-letter\//);
  assert.equal(resolveGuideSource('seo_en_jobcenter_hearing', '', 'https://www.google.de/search?q=jobcenter+anhoerung', 'https://briefai.salvesca.com'), 'g_en_jchear_ref_google');
});

test('guide is bounded, sourced, and links to the official stores', () => {
  assert.match(guide, /general information, not legal or social-benefits advice/i);
  assert.match(guide, /no single deadline stated here/i);
  assert.match(guide, /arbeitsagentur\.de\/grundsicherung\/pflichten-verstehen-und-beachten\/rechte-pflichten-minderungen/);
  assert.match(guide, /gesetze-im-internet\.de\/sgb_10\/__24\.html/);
  assert.match(guide, /apps\.apple\.com\/app\/id6794959959/);
  assert.match(guide, /play\.google\.com\/store\/apps\/details\?id=com\.briefai\.briefai_germany/);
  assert.match(guide, /AI can miss or misread details/i);
});
