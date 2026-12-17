import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

// Every pattern below names only ASCII characters, so the log is handled as a
// latin1 string: one character per input byte. Non-ASCII bytes stay untouched
// and round-trip byte for byte, with no UTF-8 decode/encode pass.
let name = '';
let raw;
try {
  name = readdirSync('/input')[0];
  raw = readFileSync('/input/' + name);
} catch {
  raw = readFileSync(0);
}

const clean = raw
  .toString('latin1')
  .replace(/(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]')
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');

if (name) {
  writeFileSync('/output/' + (name.endsWith('.in') ? name.slice(0, -3) + '.out' : name + '.out'), clean, 'latin1');
} else {
  process.stdout.write(Buffer.from(clean, 'latin1'));
}
