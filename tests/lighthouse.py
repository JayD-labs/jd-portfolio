"""Run Lighthouse on localhost; save HTML/JSON reports and enforce quality gates."""
import json
import os
import subprocess
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

ROOT = Path(__file__).resolve().parents[1]
REPORTS = ROOT / 'reports' / 'lighthouse'
LIMITS = {'performance': 0.90, 'accessibility': 0.95,
          'best-practices': 0.90, 'seo': 0.90}


def audit(url, mode):
    report = REPORTS / mode
    # robots.txt is intentionally private-preview only; production indexing is
    # reviewed at release. The other SEO checks must still pass.
    args = ['npx', '--yes', 'lighthouse@13.8.0', url,
            '--chrome-flags=--headless --no-sandbox', '--quiet',
            '--output=json', '--output=html', f'--output-path={report}',
            '--only-categories=performance,accessibility,best-practices,seo',
            '--skip-audits=is-crawlable']
    if mode == 'desktop':
        args.append('--preset=desktop')
    if os.name == 'nt':
        args[0] = 'npx.cmd'
    subprocess.run(args, check=True, timeout=180, cwd=ROOT)
    data = json.loads(report.with_suffix('.report.json').read_text(encoding='utf-8'))
    if data.get('runtimeError'):
        raise RuntimeError(data['runtimeError'])
    scores = {key: data['categories'][key]['score'] for key in LIMITS}
    print(mode, scores)
    return [f'{mode}: {key} {scores[key]} < {minimum}'
            for key, minimum in LIMITS.items()
            if scores[key] is None or scores[key] < minimum]


def main():
    REPORTS.mkdir(parents=True, exist_ok=True)
    handler = partial(SimpleHTTPRequestHandler, directory=str(ROOT / 'site'))
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        url = f'http://127.0.0.1:{server.server_port}/'
        try:
            errors = audit(url, 'mobile') + audit(url, 'desktop')
        finally:
            server.shutdown()
    if errors:
        raise SystemExit('\n'.join(errors))
    print('Lighthouse quality gates passed.')


if __name__ == '__main__':
    main()
