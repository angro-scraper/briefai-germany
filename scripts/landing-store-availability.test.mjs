import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import test from 'node:test';

const html = await readFile(new URL('../install-site/index.html', import.meta.url), 'utf8');

test('all localized store notes tell users to check availability in their country', () => {
  const notes = [...html.matchAll(/note:'([^']*)'/g)].map((match) => match[1]);
  assert.equal(notes.length, 16);

  for (const note of notes) {
    assert.match(note, /country|Land|zem|зем|pays|Paese|país|ülke|страна|стран|краї|kraju|țara|بلد/i);
    assert.doesNotMatch(note, /may be unavailable|nicht verfügbar|niedostęp|indisponib|не биде достапна|недоступ|puede no estar disponible|alınamayabilir|قد لا يتوفر/i);
  }
});

test('the download section links directly to the current official store listings', () => {
  assert.match(html, /play\.google\.com\/store\/apps\/details\?id=com\.briefai\.briefai_germany/);
  assert.match(html, /apps\.apple\.com\/app\/id6794959959/);
});
