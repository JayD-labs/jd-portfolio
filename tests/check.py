"""Check HTML structure, local links, app assets, JS syntax and file size."""
import json
import struct
import subprocess
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / 'site'


class PageParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links = []
        self.ids = []
        self.title = 0
        self.h1 = 0
        self.lang = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            self.ids.append(attrs['id'])
        if tag == 'html':
            self.lang = attrs.get('lang') == 'de'
        if tag == 'title':
            self.title += 1
        if tag == 'h1':
            self.h1 += 1
        self.links.extend(attrs[key] for key in ('href', 'src') if key in attrs)


def check_pages():
    pages = {}
    for path in SITE.rglob('*.html'):
        parser = PageParser()
        parser.feed(path.read_text(encoding='utf-8'))
        pages[path.resolve()] = parser
        assert parser.lang and parser.title == 1 and parser.h1 == 1, path
        assert len(set(parser.ids)) == len(parser.ids), path
    assert pages, 'No HTML pages found'
    for path, parser in pages.items():
        for link in parser.links:
            url = urlsplit(link)
            if url.scheme or url.netloc:
                continue
            if not url.path:
                target = path
            elif url.path.startswith('/'):
                target = SITE / unquote(url.path.lstrip('/'))
            else:
                target = path.parent / unquote(url.path)
            if target.is_dir() or url.path.endswith('/'):
                target /= 'index.html'
            target = target.resolve()
            assert target.is_relative_to(SITE.resolve()), link
            assert target.is_file(), f'{path.name}: missing {link}'
            if url.fragment and target in pages:
                assert unquote(url.fragment) in pages[target].ids, link
    print(f'{len(pages)} HTML pages checked (structure, internal paths and anchors).')


def check_manifest():
    manifest = json.loads((SITE / 'manifest.webmanifest').read_text())
    assert manifest['scope'] == manifest['start_url'] == manifest['id'] == '/'
    assert manifest['display'] == 'standalone'
    assert {'192x192', '512x512'} <= {icon['sizes'] for icon in manifest['icons']}
    icons = manifest['icons'] + [{'src': '/assets/icons/jd-180.png', 'sizes': '180x180'}]
    for icon in icons:
        path = (SITE / icon['src'].lstrip('/')).resolve()
        assert path.is_relative_to(SITE.resolve()), icon
        data = path.read_bytes()
        assert data[:8] == b'\x89PNG\r\n\x1a\n', path
        assert struct.unpack('>II', data[16:24]) == tuple(map(int, icon['sizes'].split('x'))), path
    print('Manifest and icon dimensions passed.')


def check_source_size():
    for directory in (SITE, ROOT / 'tests', ROOT / 'scripts', ROOT / '.github'):
        for path in directory.rglob('*'):
            if path.suffix not in {'.html', '.css', '.js', '.py', '.yml', '.yaml'}:
                continue
            if not path.is_file():
                continue
            lines = path.read_text(encoding='utf-8').splitlines()
            assert len(lines) <= 500, f'{path.name}: split this file (>500 lines)'
            assert max(map(len, lines), default=0) <= 1000, f'{path.name}: excessively long line'
    print('Maintainability limits passed (500 lines per source file, 1000 characters per line).')


if __name__ == '__main__':
    check_pages()
    check_manifest()
    check_source_size()
    for path in SITE.rglob('*.js'):
        subprocess.run(['node', '--check', str(path)], check=True)
    print('Static checks passed.')
