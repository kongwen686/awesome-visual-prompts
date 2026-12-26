import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { composePrompt, formats, isExample } from './prompt-lab.ts';
import samples from './prompt-examples.json' with { type: 'json' };

assert.equal(samples.length, 30);
assert.equal(new Set(samples.map(s => s.id)).size, samples.length);
for (const lang of ['zh', 'en']) {
  const doc = readFileSync(new URL('./examples/' + lang + '.md', import.meta.url), 'utf8');
  for (const s of samples) {
    assert.match(s.id, /^[a-z0-9-]+$/);
    assert.ok(isExample(s));
    assert.ok(doc.includes('/tools/prompt-generator#' + s.id + ')'));
    assert.ok(doc.includes(s.exercise[lang]));
    for (const format of formats) {
      const text = composePrompt(s, s.subject[lang], lang, format);
      assert.ok(text.includes(s.ratio) && !text.includes('undefined'));
      if (format === 'Universal') assert.ok(doc.includes('> ' + text));
      if (format === 'Midjourney') assert.ok(text.endsWith('--ar ' + s.ratio));
    }
  }
}
assert.equal(composePrompt(samples[0], ' ', 'zh', 'Universal'), '');
assert.ok(!isExample({...samples[0], light: 'unknown'}));
assert.match(composePrompt(samples[0], 'pavilion', 'en', 'SDXL', 'text'), /Negative prompt: text$/);
assert.match(composePrompt(samples[0], 'pavilion', 'en', 'Midjourney', 'text'), /--no text$/);
console.log('Passed 30 bilingual studies across ' + formats.length + ' text formats. Both guides match the source data.');
