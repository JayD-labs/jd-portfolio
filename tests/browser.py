"""Chromium: responsive layout, navigation, manifest and offline/update behavior."""
import os
import shutil
import tempfile
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import Error, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
WIDTHS = (320, 375, 390, 430, 768, 820, 1024, 1440, 1920)
PAGES = ('/', '/impressum/', '/datenschutz/', '/404.html')
REPORTS = ROOT / 'reports' / 'screenshots'


def check_layout(browser, url):
    REPORTS.mkdir(parents=True, exist_ok=True)
    for scheme in ('dark', 'light'):
        context = browser.new_context(color_scheme=scheme, service_workers='block')
        page = context.new_page()
        for width in WIDTHS:
            page.set_viewport_size({'width': width, 'height': 900})
            for path in PAGES:
                response = page.goto(url + path)
                assert response.status == 200, (path, response.status)
                assert page.locator('h1').is_visible(), path
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (width, path, scheme)
                assert page.locator('nav[aria-label="Hauptnavigation"]').is_visible()
            page.goto(url + '/')
            assert page.locator('#projects .card').count() == 4
            assert page.locator('#projects .featured').count() == 1
            assert page.locator('html').get_attribute('data-layout') == 'portfolio-v2'
            assert 'SQLite' in page.locator('#skills .skill').nth(2).inner_text()
            assert 'CI/CD' not in page.locator('#skills .skill').nth(1).inner_text()
            for link in page.locator('.links a, .contact-links a, .nav nav a').all():
                assert link.bounding_box()['height'] >= 44, link.inner_text()
            assert page.evaluate("""() => [...document.querySelectorAll('.project-grid > .card, .skill-grid > .card')]
                .every(el => el.scrollWidth <= el.clientWidth + 1)"""), (width, scheme)
            assert page.locator('.profile-photo').evaluate('(img) => img.complete && img.naturalWidth > 0')
            assert page.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--green-600').trim().toLowerCase()") == '#0b6406'
            if width in (390, 820, 1440):
                page.screenshot(path=REPORTS / f'{scheme}-{width}.png', full_page=True)
            print(f'Layout: {scheme}, {width}px, all four pages')
        context.close()


def check_interactions(browser, url, site):
    context = browser.new_context(color_scheme='dark')
    page = context.new_page()
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(url + '/')
    page.keyboard.press('Tab')
    assert page.evaluate('document.activeElement.classList.contains("skip")')
    page.keyboard.press('Enter')
    assert page.evaluate('location.hash') == '#main'
    assert page.evaluate('document.activeElement.id') == 'main'
    page.locator('#theme').click()
    assert page.evaluate('document.documentElement.dataset.theme') == 'light'
    assert page.locator('#theme').get_attribute('aria-label') == 'Zum dunklen Design wechseln'
    page.reload()
    assert page.evaluate('document.documentElement.dataset.theme') == 'light'
    page.wait_for_function('navigator.serviceWorker.controller !== null')
    assert page.evaluate('navigator.serviceWorker.ready.then(r => r.scope)') == url + '/'
    manifest = context.new_cdp_session(page).send('Page.getAppManifest')
    assert not manifest.get('errors'), manifest.get('errors')

    context.set_offline(True)
    page.goto(url + '/')
    assert page.locator('h1').is_visible()
    assert page.locator('.profile-photo').evaluate('(img) => img.complete && img.naturalWidth > 0')
    assert page.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--green-600').trim().toLowerCase()") == '#0b6406'
    # The worker must not serve the cached homepage for an obsolete Axiom URL.
    try:
        page.goto(url + '/axiom/index.html')
    except Error as error:
        assert 'ERR_INTERNET_DISCONNECTED' in str(error), str(error)
    else:
        raise AssertionError('Axiom unexpectedly loaded offline')
    context.set_offline(False)
    page.goto(url + '/')
    worker = site / 'sw.js'
    original = worker.read_text()
    import re
    match = re.search(r"const CACHE = '([^']+)'", original)
    assert match, 'Missing cache version'
    old = match.group(1)
    new = old + '-test-update'
    worker.write_text(original.replace(old, new))
    page.evaluate('navigator.serviceWorker.getRegistration().then(r => r.update())')
    page.wait_for_function('names => caches.keys().then(k => k.includes(names.new) && !k.includes(names.old))', arg={'old': old, 'new': new})
    context.set_offline(True)
    page.goto(url + '/')
    assert page.locator('h1').is_visible()
    context.set_offline(False)
    assert not errors, errors
    context.close()

    with browser.new_context(java_script_enabled=False) as nojs:
        page = nojs.new_page()
        page.goto(url + '/')
        assert page.locator('#projects').is_visible()
        page.get_by_role('navigation', name='Hauptnavigation').get_by_role('link', name='Projekte').click()
        assert page.url.endswith('#projects')
        page.get_by_role('link', name='Impressum').click()
        assert page.locator('h1').inner_text() == 'Impressum'
    print('Keyboard, theme, no-JS navigation, manifest, offline and SW update passed.')


def main():
    with tempfile.TemporaryDirectory() as tmp:
        site = Path(tmp) / 'site'
        shutil.copytree(ROOT / 'site', site)
        handler = partial(SimpleHTTPRequestHandler, directory=str(site))
        with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server:
            Thread(target=server.serve_forever, daemon=True).start()
            url = f'http://127.0.0.1:{server.server_port}'
            try:
                with sync_playwright() as playwright:
                    options = {'headless': True}
                    if os.environ.get('CHROMIUM_PATH'):
                        options['executable_path'] = os.environ['CHROMIUM_PATH']
                    browser = playwright.chromium.launch(**options)
                    check_layout(browser, url)
                    check_interactions(browser, url, site)
                    browser.close()
            finally:
                server.shutdown()


if __name__ == '__main__':
    main()
