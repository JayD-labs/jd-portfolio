import { cp, mkdir, rm, copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const target = resolve('.generated-public');
// Only the generated staging directory is replaced.
await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });
for (const name of ['assets', 'axiom']) {
  await cp(name, resolve(target, name), { recursive: true, force: false });
}
for (const name of ['CNAME', 'manifest.webmanifest']) {
  await copyFile(name, resolve(target, name));
}
// Public historical Axiom URLs remain available. The entry page explicitly
// distinguishes historical installers from the current public project.
await copyFile('src/legacy/axiom.html', resolve(target, 'axiom/index.html'));

await copyFile('src/scripts/contact-mail.mjs', resolve(target, 'assets/contact-mail.mjs'));
