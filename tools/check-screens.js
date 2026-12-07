#!/usr/bin/env node
/*
 * Картинки в браузере: свой http-сервер, главная, экран мира и темы с
 * картинками на 375 и 1280 в двух темах; затем офлайн.
 *
 *     node tools/check-screens.js [--shots design/shots/embed-1]
 *
 * Нужен Playwright для Node (берётся и из кэша npx). Ошибки консоли,
 * незагрузившаяся картинка или ответ >= 400 дают код выхода 1.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const http = require('http');

function loadPlaywright() {
  const roots = [];
  const npx = path.join(process.env.LOCALAPPDATA || '', 'npm-cache', '_npx');
  if (fs.existsSync(npx)) fs.readdirSync(npx).forEach((d) => roots.push(path.join(npx, d, 'node_modules')));
  for (const name of ['playwright', 'playwright-core']) {
    try { return require(name); } catch (e) { /* дальше */ }
    for (const r of roots) { try { return require(path.join(r, name)); } catch (e) { /* дальше */ } }
  }
  console.error('Playwright не найден');
  process.exit(2);
}

const ROOT = path.resolve(__dirname, '..');
const i = process.argv.indexOf('--shots');
const SHOTS = i > 0 ? path.resolve(process.argv[i + 1]) : null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png' };
const TOPICS = ['a1-someany', 'a1-havegot', 'present-simple', 'a1-prepositions', 'a1-demonstratives', 'a1-can'];

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});

(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const url = `http://127.0.0.1:${server.address().port}/`;
  const pw = loadPlaywright();
  const browser = await pw.chromium.launch().catch(() => pw.chromium.launch({ channel: 'chrome' }));
  const problems = [];

  for (const width of [375, 1280]) {
    for (const theme of ['light', 'dark']) {
      const tag = `${width}-${theme}`;
      const ctx = await browser.newContext({ viewport: { width, height: width < 700 ? 812 : 800 } });
      await ctx.addInitScript((t) => localStorage.setItem('tensesThemeV1', t), theme);
      // без профиля героини открылась бы карточка имени и закрыла экран
      await ctx.addInitScript(() => { if (!localStorage.getItem('egHeroV1')) localStorage.setItem('egHeroV1', '{}'); });
      const page = await ctx.newPage();
      page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') problems.push(`${tag} консоль: ${m.text()}`); });
      page.on('pageerror', (e) => problems.push(`${tag} ошибка: ${e.message}`));
      page.on('response', (r) => { if (r.status() >= 400) problems.push(`${tag} ${r.status()} ${r.url()}`); });
      const shot = async (name, opts) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `${name}-${tag}.png`), ...opts }); };
      const loaded = async (sel) => {
        for (const img of await page.$$(sel)) {
          await img.scrollIntoViewIfNeeded();
          const ok = await img.evaluate((el) => el.decode().then(() => el.naturalWidth > 0, () => false));
          if (!ok) problems.push(`${tag} не загрузилась: ${await img.getAttribute('src')}`);
        }
      };

      await page.goto(url);
      await loaded('#home .world-card img');
      await page.evaluate(() => window.scrollTo(0, 0));
      await shot('home');
      if (width >= 1024) await page.click('#side [data-nav="world"]'); else await page.click('#home .world-card');
      await loaded('#screen-world img');
      await page.evaluate(() => window.scrollTo(0, 0));
      await shot('world', { fullPage: true });
      const map = await page.$('#screen-world .world-map');
      await map.scrollIntoViewIfNeeded();
      if (SHOTS) await map.screenshot({ path: path.join(SHOTS, `map-${tag}.png`) });
      // метки не должны перекрывать друг друга и выходить за карту
      const bad = await page.evaluate(() => {
        const m = document.querySelector('.world-map').getBoundingClientRect();
        const r = [...document.querySelectorAll('.place-pin')].map((b) => b.getBoundingClientRect());
        const out = [];
        r.forEach((a, i) => {
          if (a.left < m.left || a.right > m.right || a.top < m.top || a.bottom > m.bottom) out.push(`метка ${i + 1} вне карты`);
          r.slice(i + 1).forEach((b, k) => {
            if (Math.hypot(a.x - b.x, a.y - b.y) < a.width) out.push(`метки ${i + 1} и ${i + k + 2} перекрываются`);
          });
        });
        if (document.documentElement.scrollWidth > window.innerWidth) out.push('горизонтальная прокрутка');
        return out;
      });
      bad.forEach((b) => problems.push(`${tag} ${b}`));
      await page.click('.place-pin[data-place="2"]');
      await shot('place');
      await page.click('#worldPanel .place-link');
      if (!(await page.$('#screen-a1-havegot.active'))) problems.push(`${tag} ссылка из метки не открыла тему`);
      await page.goBack();
      if (!(await page.$('#screen-world.active'))) problems.push(`${tag} «назад» не вернул на экран мира`);
      await page.click('.place-pin[data-place="8"]');
      // конюшня: сцена S5 стоит в A1 can, значит у метки есть ссылка на тему
      if (!(await page.$('#worldPanel .place-link[data-topic-link="a1-can"]'))) problems.push(`${tag} у конюшни нет ссылки на A1 can`);

      for (const id of TOPICS) {
        await page.goto(url);
        await page.evaluate((t) => {
          if (window.innerWidth >= 1024) document.querySelector(`#side [data-nav="${t}"]`).click();
          else document.querySelector(`#home [data-open="${t}"]`).click();
        }, id);
        await page.click(`#screen-${id} .subnav-btn[data-pane="texts"]`);
        await loaded(`#screen-${id} .scene-img img`);
        await page.evaluate(() => window.scrollTo(0, 0));
        await shot(id);
      }

      // офлайн: после установки воркера картинки есть даже без сети
      if (theme === 'light') {
        await page.goto(url);
        await page.evaluate(() => navigator.serviceWorker.ready);
        await page.reload();
        await ctx.setOffline(true);
        await page.reload();
        const off = await page.evaluate(async () => {
          const out = [];
          for (const id of ['world-map', 'scene-office', 'cast-son']) {
            for (const f of [`assets/img/${id}.webp`, `assets/img/${id}-640.webp`]) {
              const ok = await fetch(f).then((r) => r.ok, () => false);
              if (!ok) out.push(f);
            }
          }
          return out;
        });
        off.forEach((f) => problems.push(`${tag} офлайн нет ${f}`));
        await ctx.setOffline(false);
      }
      await ctx.close();
      console.log('пройдено ' + tag);
    }
  }
  await browser.close();
  server.close();
  problems.forEach((p) => console.log('  ФЕЙЛ ' + p));
  console.log(problems.length ? `проблем: ${problems.length}` : 'всё сходится');
  process.exit(problems.length ? 1 : 0);
})().catch((e) => { console.error(e.message); process.exit(1); });
