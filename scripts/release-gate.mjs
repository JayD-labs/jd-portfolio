import { readFile } from 'node:fs/promises';

// A deliberately separate production gate: legal approval is required.
const policy = JSON.parse(await readFile('release-policy.json','utf8'));
if (policy.legalReviewed !== true || policy.ownerApproved !== true) {
  console.error('Production blocked: legal review and owner approval required.');
  process.exitCode = 1;
}
