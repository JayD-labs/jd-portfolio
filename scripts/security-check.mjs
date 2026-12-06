import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const rules = [
  ['GitHub token', /(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})/],
  ['OpenAI API key', /sk-proj-[A-Za-z0-9_-]{30,}/],
  ['AWS access key', /AKIA[A-Z0-9]{16}/],
  ['private key', /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/],
  ['private Vault endpoint', /vault\.jd-schuldt\.de/i],
  ['private IPv4 address', /\b(?:192\.168\.\d{1,3}\.\d{1,3}|10\.\d{1,3}\.\d{1,3}\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})\b/],
];
async function walk(dir) {
  const entries = await readdir(dir,{withFileTypes:true});
  for (const entry of entries) {
    const path = join(dir,entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (/\.(astro|ts|mjs|css|md|html|json)$/.test(path)) {
      const content = await readFile(path,'utf8');
      for (const [label,regex] of rules) if (regex.test(content)) {
        console.error('Potential ' + label + ' in ' + path + ' (value withheld)');
        process.exitCode = 1;
      }
    }
  }
}
await walk('src');
await walk('public/assets');
if (!process.exitCode) console.log('New source: no configured secret or private-endpoint patterns found. Not a comprehensive secret scan.');
