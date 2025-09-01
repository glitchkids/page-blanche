import { readFileSync } from 'node:fs';

export function readSveltefile() {
  const source = readFileSync(import.meta.dirname + '\\index.svelte', {
    encoding: 'utf-8',
  });
  return source;
}
