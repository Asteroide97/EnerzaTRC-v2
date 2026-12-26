import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

const origin = 'https://www.enerzatrc.com.mx';
const key = '4eaa41fd9dce40ef9438efbd155528c6';
const state = '.indexnow-state.json';
const valid = url => typeof url === 'string' && url.startsWith(origin + '/') &&
  /^\/[a-z0-9/-]*$/.test(url.slice(origin.length)) && new URL(url).href === url;

async function get(url) {
  const res = await fetch(url, {redirect:'error', signal:AbortSignal.timeout(20000)});
  if (res.status !== 200) throw Error(url + ' HTTP ' + res.status);
  return res.text();
}

if ((await get(origin + '/' + key + '.txt')).trim() !== key) throw Error('IndexNow key mismatch');
const sitemap = await get(origin + '/sitemap.xml');
const urls = [...new Set(Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g),
  ([,url]) => url === origin ? origin + '/' : url))];
if (!urls.length || !urls.every(valid) || !sitemap.includes('</urlset>')) throw Error('Unexpected sitemap');
let previous = {};
try {
  previous = JSON.parse(await readFile(state, 'utf8'));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  previous = JSON.parse(await readFile(new URL('./indexnow-initial.json', import.meta.url), 'utf8'));
}
const current = {};
for (const url of urls) {
  const html = await get(url);
  if (!html.includes('</main>') || /<meta[^>]*name="robots"[^>]*noindex/i.test(html))
    throw Error('Check page before submitting ' + url);
  // Ignore build IDs, asset hashes and Next.js hydration scripts.
  const content = html.match(/<title>.*?<\/title>|<meta name="description"[^>]*>|<link rel="canonical"[^>]*>|<script type="application\/ld\+json"[^>]*>.*?<\/script>|<main\b[^>]*>.*?<\/main>/gs);
  if (!content?.some(part => part.startsWith('<main'))) throw Error('Missing content ' + url);
  current[url] = createHash('sha256').update(content.join('').replace(/<script(?! type="application\/ld\+json")[^>]*>.*?<\/script>/gs,'')).digest('hex');
}
const urlList = urls.filter(url => previous[url] !== current[url]);
for (const url of Object.keys(previous)) {
  if (valid(url) && !current[url]) urlList.push(url);
}
console.log('Sitemap:', urls.length, 'Changed URLs:', urlList.length);
if (urlList.length > 10000) throw Error('Batch too large');
if (urlList.length && process.argv.includes('--submit')) {
  const response = await fetch('https://api.indexnow.org/indexnow', {
    method:'POST', redirect:'error', signal:AbortSignal.timeout(30000),
    headers:{'Content-Type':'application/json; charset=utf-8'},
    body:JSON.stringify({host:new URL(origin).hostname, key, urlList})
  });
  console.log('IndexNow HTTP', response.status);
  if (![200,202].includes(response.status)) throw Error('Submission rejected');
}
if (process.argv.includes('--submit')) await writeFile(state, JSON.stringify(current));
