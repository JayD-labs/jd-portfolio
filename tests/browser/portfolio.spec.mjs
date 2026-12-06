import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const routes = ['/', '/about/', '/skills/', '/projects/', '/homelab/', '/roadmap/', '/certificates/', '/journal/', '/contact/', '/projects/axiom/', '/projects/backup/', '/projects/vaultwarden/', '/projects/lifehub/', '/projects/portfolio/', '/projects/homelab/', '/journal/architektur/', '/impressum/', '/datenschutz/', '/vault/'];

test('all routes load, have one H1, no horizontal overflow or resource errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.status() >= 400 && response.url().startsWith('http://127.0.0.1:4321/')) errors.push(response.url() + ': ' + response.status());
  });
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.ok(), route).toBe(true);
    await expect(page.locator('h1'), route).toHaveCount(1);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow, route).toBe(false);
  }
  expect(errors).toEqual([]);
});

test('keyboard skip link and project navigation work', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link',{name:'Zum Hauptinhalt'})).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();
  await page.getByRole('link',{name:'Projekte entdecken'}).click();
  await expect(page).toHaveURL(/\/projects\/$/);
  await page.getByRole('link',{name:'JD Backup System'}).click();
  await expect(page.getByRole('heading',{name:'JD Backup System',exact:true})).toBeVisible();
});

test('certificate links resolve to actual PDF files', async ({ page, request }) => {
  await page.goto('/certificates/');
  const pdfs = await page.locator('a[href$=".pdf"]').evaluateAll(anchors => anchors.map(a => a.getAttribute('href')));
  expect(pdfs).toHaveLength(15);
  for (const path of pdfs) {
    const response = await request.get(path);
    expect(response.ok(), path).toBe(true);
    expect((await response.body()).subarray(0,5).toString(), path).toBe('%PDF-');
  }
});

for (const route of ['/', '/skills/', '/projects/', '/projects/vaultwarden/', '/roadmap/', '/certificates/', '/journal/architektur/', '/contact/']) {
  test('axe WCAG checks: ' + route, async ({ page }) => {
    await page.goto(route);
    const result = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    expect(result.violations.map(v=>({id:v.id, nodes:v.nodes.map(n=>n.target)}))).toEqual([]);
  });
}

test('reduced motion is respected and preview screenshot is generated', async ({ page }, testInfo) => {
  await page.emulateMedia({ reducedMotion:'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading',{level:1})).toBeVisible();
  expect(await page.locator('.button').first().evaluate(element=>getComputedStyle(element).transitionDuration)).toBe('0s');
  await page.screenshot({path:testInfo.outputPath('home.png'),fullPage:true});
});

test('contact prepares an encoded mail draft without sending', async ({ page }) => {
  await page.goto('/contact/');
  await page.evaluate(() => {
    document.addEventListener('click', event => {
      const link = event.target.closest('a');
      if (link?.href.startsWith('mailto:') && link.href.includes('?subject=')) {
        event.preventDefault();
        document.body.dataset.testMail = link.href;
      }
    });
  });
  const button = page.getByRole('button', {name:'E-Mail öffnen'});
  await expect(button).toBeEnabled();
  await button.click();
  await expect(page.locator('body')).not.toHaveAttribute('data-test-mail', /mailto:/);
  await page.getByLabel('Name (optional)',{exact:true}).fill('Test & Name');
  await page.getByLabel('Betreff',{exact:true}).fill('Anfrage & Projekt');
  await page.getByLabel('Nachricht',{exact:true}).fill('Grüße #1');
  await button.click();
  const uri = new URL(await page.locator('body').getAttribute('data-test-mail'));
  expect(uri.pathname).toBe('Kontakt@jd-schuldt.de');
  expect(uri.searchParams.get('subject')).toBe('Anfrage & Projekt');
  expect(uri.searchParams.get('body')).toContain('Grüße #1');
});
