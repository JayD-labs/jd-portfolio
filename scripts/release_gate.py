from pathlib import Path
import json

root = Path(__file__).resolve().parents[1]
policy = json.loads((root / 'release-policy.json').read_text())
required = ('ownerApproved', 'legalReviewed', 'legacyReviewed',
            'domainVerified', 'liveDemoVerified', 'oldWorkerChecked')
if not all(policy.get(k) is True for k in required):
    raise SystemExit('Release blocked: approval, legal, URL retirement, domain, demo or worker review missing.')
if 'Disallow: /' in (root / 'site/robots.txt').read_text():
    raise SystemExit('Release blocked: preview robots.txt still active.')
print('Release gate passed.')
