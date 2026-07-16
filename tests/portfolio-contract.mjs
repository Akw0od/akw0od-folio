import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const jobMasterImage = readFileSync(new URL('../assets/work-jobmaster.jpg', import.meta.url));

const checks = [
  ['TMIND work row links to the live site', () => assert.match(html, /<a class="work" href="https:\/\/tmind-web\.vercel\.app" target="_blank" rel="noopener">/)],
  ['Job Master is the final work item', () => {
    const workList = html.match(/<div class="worklist" id="worklist">([\s\S]*?)\n    <\/div>\n  <\/div>/)?.[1] ?? '';
    const order = [...workList.matchAll(/<div class="name"><span class="arr">⇢<\/span>([^<]+)<\/div>/g)].map(match => match[1]);
    assert.deepEqual(order, ['TMIND AI', 'TAOISTFATE', 'HUSKY PATHS', 'JOB MASTER']);
  }],
  ['TV channels mirror the requested work order', () => {
    assert.match(html, /const PREV_BG = \['#cfe3da', '#171310', '#4b2e83', '#24292f'\]/);
    assert.match(html, /const PREV_URL = \['https:\/\/tmind-web\.vercel\.app', 'https:\/\/taoistfate\.com', 'https:\/\/huskypaths\.com', 'https:\/\/github\.com\/Akw0od\/job-master'\]/);
    assert.match(html, /const PREV_NAME = \['tmind', 'taoistfate\.com', 'huskypaths\.com', 'github\/job-master'\]/);
    const screen = html.match(/<div class="wscreen" id="wscreen">([\s\S]*?)<\/div>/)?.[1] ?? '';
    const images = [...screen.matchAll(/<img src="([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(images, ['assets/work-tmind.jpg', 'assets/work-taoistfate.jpg', 'assets/work-huskypaths.jpg', 'assets/work-jobmaster.jpg']);
  }],
  ['Job Master uses the supplied dashboard screenshot', () => {
    assert.equal(createHash('sha256').update(jobMasterImage).digest('hex'), 'e170d71fc90176000fea240409f43f2e53b27d8318409e1bd870a5ede1f3c173');
  }],
  ['SEO description names the current Job Master project', () => {
    const description = html.match(/<meta name="description" content="([^"]+)">/)?.[1] ?? '';
    assert.match(description, /Job Master/);
    assert.doesNotMatch(description, /DateDrop/);
  }],
  ['canonical URL is absolute', () => assert.match(html, /<link rel="canonical" href="https:\/\/akw0od-folio\.vercel\.app\/">/)],
  ['Open Graph image is absolute', () => assert.match(html, /<meta property="og:image" content="https:\/\/akw0od-folio\.vercel\.app\/assets\/avatar\.jpg">/)],
  ['navigation controls use native buttons', () => assert.doesNotMatch(html, /<div class="cell" data-go=/)],
  ['native cell buttons preserve inherited typography', () => assert.match(html, /button\.cell\{[^}]*font:inherit;[^}]*color:inherit;/s)],
  ['language switch is a native button', () => assert.match(html, /<button type="button" class="cell langcell mono" id="langToggle"/)],
  ['social controls use native links', () => assert.match(html, /<a class="cell icell" id="navLinkedin"[^>]+aria-label="LinkedIn"/)],
  ['semantic mail link preserves the original visual treatment', () => assert.match(html, /\.mailrow\{[^}]*text-decoration:none;/s)],
  ['dynamic card backs include English copy', () => {
    assert.match(html, /Front flip/);
    assert.match(html, /Bench PR/);
    assert.match(html, /Flip to cast/);
    assert.match(html, /function syncCardLanguage\(\)/);
  }],
  ['card deck expands and raises cards for keyboard focus', () => {
    assert.match(html, /deck\.addEventListener\('focusin'/);
    assert.match(html, /deck\.addEventListener\('focusout'/);
    assert.match(html, /focusedCard\.style\.zIndex/);
  }],
  ['TV preview exposes keyboard link semantics', () => assert.match(html, /class="tv-screen" id="tvScreen" role="link" tabindex="0"/)],
];

let failed = 0;
for (const [name, check] of checks) {
  try {
    check();
    console.log(`PASS ${name}`);
  } catch (error) {
    failed++;
    console.error(`FAIL ${name}`);
    console.error(`  ${error.message.split('\n')[0]}`);
  }
}

if (failed) {
  console.error(`\n${failed}/${checks.length} contract checks failed.`);
  process.exit(1);
}

console.log(`\n${checks.length}/${checks.length} contract checks passed.`);
