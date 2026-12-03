import { readFileSync, writeFileSync } from 'node:fs';
import { CHRONICLE_SECTIONS } from '../src/chronicle.ts';

const file = new URL('../BOOK-I.md', import.meta.url);
const paragraphs = [
  '# The POTIFY Chronicle · Book I',
  '[Return to the free edition](https://potify-first-cycle.wile-e-coyot.chatgpt.site/#edition) · [Chapter II — The First Seed](#chapter-ii)',
];

for (const section of CHRONICLE_SECTIONS) {
  paragraphs.push('## ' + section.heading);
  if (section.subheading) paragraphs.push('*' + section.subheading + '*');
  paragraphs.push(...section.paragraphs);
}

paragraphs.push('[Return to the free edition](https://potify-first-cycle.wile-e-coyot.chatgpt.site/#edition)');
const markdown = paragraphs.join('\n\n') + '\n';
if (process.argv.includes('--check')) {
  if (readFileSync(file, 'utf8') !== markdown) {
    throw new Error('Regenerate BOOK-I.md with npm run build:reader.');
  }
} else {
  writeFileSync(file, markdown);
}
