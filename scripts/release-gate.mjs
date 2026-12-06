import { readFile } from 'node:fs/promises';

const policy = JSON.parse(await readFile('release-policy.json','utf8'));
const pkg = JSON.parse(await readFile('package.json','utf8'));
if (policy.ownerApproved !== true) {
  console.error('Production blocked: owner approval required.');
  process.exitCode = 1;
} else if (policy.legalReviewed !== true) {
  const exception = policy.ownerRequestedReleaseWithOpenLegalReview;
  if (exception?.version !== pkg.version || !exception.reason || !exception.date) {
    console.error('Production blocked: legal review or explicitly documented version-specific owner exception required.');
    process.exitCode = 1;
  } else {
    console.warn('Owner requested release with outstanding legal review for ' + pkg.version + '. This does not establish legal compliance.');
  }
}
