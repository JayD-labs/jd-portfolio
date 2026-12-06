import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve, join } from 'node:path';

const dist = resolve('dist');
const routes = ['', 'about', 'skills', 'projects', 'projects/axiom', 'projects/vaultwarden', 'projects/portfolio', 'projects/homelab', 'homelab', 'roadmap', 'certificates', 'journal', 'journal/architektur', 'contact', 'impressum', 'datenschutz', 'vault'];
const readPage = route => readFile(join(dist,route,'index.html'),'utf8');
const links = html => Array.from(html.matchAll(/\b(?:href|src)="([^"]+)"/g), match => match[1]);
const target = async pathname => {
  const file = resolve(dist, '.' + pathname);
  assert.ok(file === dist || file.startsWith(dist + '/'), 'path must stay in dist');
  return (await stat(file)).isDirectory() ? join(file,'index.html') : file;
};

test('all 17 portfolio routes have metadata, a single H1, a skip link and CSP', async () => {
  for (const route of routes) {
    const html = await readPage(route);
    assert.match(html, /<html lang="de"/, route);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, route);
    assert.match(html, /<title>[^<]+<\/title>/, route);
    assert.match(html, /name="description" content="[^"]+"/, route);
    assert.match(html, /rel="canonical"/, route);
    assert.match(html, /href="#main-content"/, route);
    assert.match(html, /http-equiv="Content-Security-Policy"/i, route);
    if (route !== 'contact') assert.doesNotMatch(html, /<script\b/i, route);
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);
    assert.equal(new Set(ids).size, ids.length, 'duplicate ids: ' + route);
  }
});

test('local links resolve including anchors', async () => {
  for (const route of routes) {
    const html = await readPage(route);
    const base = new URL('/' + (route ? route + '/' : ''), 'https://jd-schuldt.de');
    for (const link of links(html)) {
      if (/^(https?:|mailto:|data:|tel:)/i.test(link)) continue;
      const url = new URL(link, base);
      const file = await target(url.pathname);
      assert.ok((await stat(file)).isFile(), route + ': ' + link);
      if (url.hash) assert.ok((await readFile(file,'utf8')).includes('id="' + decodeURIComponent(url.hash.slice(1)) + '"'), route + ': ' + link);
    }
  }
});

test('all 15 original PDF documents are present byte for byte and linked', async () => {
  const source = 'public/assets/certificates';
  const pdfs = (await readdir(source)).filter(f=>f.endsWith('.pdf'));
  const html = await readPage('certificates');
  assert.equal(pdfs.length,15);
  for (const file of pdfs) {
    const original = await readFile(join(source,file));
    assert.equal(original.subarray(0,5).toString(), '%PDF-');
    assert.deepEqual(await readFile(join(dist,'assets/certificates',file)), original);
    assert.ok(links(html).includes('/assets/certificates/' + file), file);
  }
});

test('domain, profile pictures and historical Axiom downloads survive', async () => {
  for (const file of ['CNAME','assets/images/profile-new.jpg','assets/images/profile-BnW.jpg','axiom/v1.1/install.sh','axiom/v1.2/install.sh','axiom/v1.2.1/install.sh']) {
    assert.deepEqual(await readFile(join(dist,file)), await readFile(join('public',file)), file);
  }
  assert.equal((await readFile(join(dist,'CNAME'),'utf8')).trim(),'jd-schuldt.de');
  assert.match(await readFile(join(dist,'axiom/index.html'),'utf8'), /Projektarchiv/);
});

test('new pages contain no client-side telemetry or private service endpoints', async () => {
  for (const route of routes) {
    const html = await readPage(route);
    assert.doesNotMatch(html,/vault\.jd-schuldt\.de|\b192\.168\.\d+\.\d+|\b10\.\d+\.\d+\.\d+|\b172\.(?:1[6-9]|2\d|3[01])\.\d+\.\d+|<iframe\b|googletagmanager|google-analytics/i,route);
    if (route !== 'contact') assert.doesNotMatch(html, /<form\b|<script\b/i, route);
  }
});

test('sitemap, robots and not-found output exist', async () => {
  const sitemap = await readFile(join(dist,'sitemap.xml'),'utf8');
  assert.match(sitemap, /https:\/\/jd-schuldt\.de\/projects\/portfolio\//);
  assert.doesNotMatch(sitemap, /\/vault\/|\/impressum\/|\/datenschutz\//);
  assert.match(await readFile(join(dist,'robots.txt'),'utf8'), /Sitemap: https:\/\/jd-schuldt\.de\/sitemap\.xml/);
  assert.match(await readFile(join(dist,'404.html'),'utf8'),/Seite nicht gefunden/);
});

test('contact is local-only, with no network form submission', async () => {
  const html = await readPage('contact');
  assert.match(html, /form-action 'none'/);
  assert.match(html, /connect-src 'none'/);
  assert.match(html, /script-src 'self'/);
  assert.match(html, /mailto:Kontakt@jd-schuldt.de/);
  assert.equal((html.match(/<script\b/g) ?? []).length, 1);
  assert.match(html, /src="\/assets\/contact-mail.mjs"/);
  const { makeMailto } = await import('../public/assets/contact-mail.mjs');
  const url = new URL(makeMailto('mailto:Kontakt@jd-schuldt.de','J & D','Hi\r\nBcc: other@example.com','Grüße & ? #'));
  assert.equal(url.pathname, 'Kontakt@jd-schuldt.de');
  assert.equal(url.searchParams.get('subject'),'Hi  Bcc: other@example.com');
  assert.equal(url.searchParams.get('body'),'Name: J & D\r\n\r\nGrüße & ? #');
  assert.equal(url.searchParams.has('bcc'),false);
});

test('retired projects are absent from public navigation and sitemap', async () => {
  for (const route of routes) {
    assert.doesNotMatch(await readPage(route), /\/projects\/(?:backup|lifehub)\/|JD Backup System|JD-LifeHub|AuthService/i, route);
  }
  assert.doesNotMatch(await readFile(join(dist,'sitemap.xml'),'utf8'), /\/projects\/(?:backup|lifehub)\//);
});

test('public manifest icons and mail script resolve', async () => {
  const manifest = JSON.parse(await readFile(join(dist,'manifest.webmanifest'),'utf8'));
  for (const icon of manifest.icons) {
    assert.ok((await stat(await target(icon.src))).isFile(), icon.src);
  }
  assert.deepEqual(await readFile(join(dist,'assets/contact-mail.mjs')),await readFile('public/assets/contact-mail.mjs'));
  await assert.rejects(stat(join(dist,'assets/prompts/portfolio.md')), {code:'ENOENT'});
});
