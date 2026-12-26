import { composePrompt, formats, isExample } from './prompt-lab.ts';
import samples from './prompt-examples.json' with { type: 'json' };

const [id, lang = 'en', format = 'Universal', subject, exclude] = process.argv.slice(2);
if (id === '--list') {
  for (const entry of samples) console.log(entry.id + '  ' + entry.subject[lang === 'zh' ? 'zh' : 'en']);
} else {
  const entry = samples.find(item => item.id === id);
  if (!entry || !isExample(entry) || !['zh', 'en'].includes(lang) || !formats.includes(format) || subject?.trim() === '') {
    console.error('Usage: node --experimental-strip-types cli.mjs <id> [en|zh] [format] [subject] [exclude]');
    console.error('Formats: ' + formats.join(' | ') + '. Use --list for IDs.');
    process.exitCode = 1;
  } else {
    console.log(composePrompt(entry, subject ?? entry.subject[lang], lang, format, exclude));
  }
}
