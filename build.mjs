import { copyFileSync, mkdirSync } from 'node:fs';

mkdirSync('dist', { recursive: true });
for (const file of ['index.html', 'harbour.svg']) {
  copyFileSync(`src/${file}`, `dist/${file}`);
}
