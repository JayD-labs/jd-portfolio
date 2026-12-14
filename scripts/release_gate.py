from pathlib import Path
import json
import os

root = Path(__file__).resolve().parents[1]
policy = json.loads((root / 'release-policy.json').read_text())
required = ('ownerApproved', 'legalReviewed', 'legacyReviewed',
            'domainVerified', 'liveDemoVerified', 'oldWorkerChecked')
approval = policy.get('redesignReleaseApproval', {})
event = json.loads(Path(os.environ['GITHUB_EVENT_PATH']).read_text())
initial = (
    os.environ.get('GITHUB_EVENT_NAME') == 'push'
    and os.environ.get('GITHUB_REF') == 'refs/heads/main'
    and event.get('before') == approval.get('parentCommit')
    and approval.get('parentCommit') == 'fbf647b4e7dcaff3e1ae2117f7c5e9deca09dc47'
    and approval.get('date') == '2026-12-14'
    and all(policy.get(k) is True for k in ('ownerApproved', 'legacyReviewed', 'liveDemoVerified'))
)
if not initial and not all(policy.get(k) is True for k in required):
    raise SystemExit('Release blocked: required reviews or approval missing.')
if initial:
    print('Approved redesign release only: owner approved with disclosed outstanding legal and manual verification items.')
if 'Disallow: /' in (root / 'site/robots.txt').read_text():
    raise SystemExit('Release blocked: preview robots.txt still active.')
print('Release gate passed.')
