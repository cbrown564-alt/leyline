// Screenshot a prototype at set scroll positions, to review it frame by frame.
// Usage: node prototypes/tools/shoot.mjs <file.html> <outDir> [--mobile] [--full] [--at=0,0.25,0.5,...] [--wait=ms]
// --at values are fractions of the scrollable height; each gives one viewport-sized frame.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import path from 'node:path';
import { mkdir } from 'node:fs/promises';

const args = process.argv.slice(2);
const flags = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => { const [k, v] = a.slice(2).split('='); return [k, v ?? true]; }));
const [file, outDir] = args.filter(a => !a.startsWith('--'));
const mobile = !!flags.mobile;
const at = (flags.at ?? '0,0.2,0.4,0.6,0.8,1').split(',').map(Number);
const wait = Number(flags.wait ?? 900);
const name = path.basename(file, '.html') + (mobile ? '-m' : '');
await mkdir(outDir, { recursive: true });

const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
const browser = await chromium.launch({ proxy: proxy ? { server: proxy } : undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile, ignoreHTTPSErrors: true, reducedMotion: flags.reduced ? 'reduce' : 'no-preference' });
const page = await ctx.newPage();
page.on('console', m => { if (m.type() === 'error') console.log('console error:', m.text()); });
page.on('pageerror', e => console.log('page error:', e.message));
await page.goto('file://' + path.resolve(file), { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(Number(flags.settle ?? 1500));
const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
console.log(name, 'scrollable', max, 'px; horizontal overflow', overflow, 'px');
if (flags.full) {
  await page.screenshot({ path: path.join(outDir, `${name}-full.jpg`), fullPage: true, type: 'jpeg', quality: 70 });
} else {
  for (const f of at) {
    await page.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), Math.round(max * f));
    await page.waitForTimeout(wait);
    await page.screenshot({ path: path.join(outDir, `${name}-${String(Math.round(f * 100)).padStart(3, '0')}.jpg`), type: 'jpeg', quality: 78 });
  }
}
await browser.close();
