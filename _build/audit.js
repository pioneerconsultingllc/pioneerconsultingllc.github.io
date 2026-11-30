const { chromium } = require(process.env.PW || 'playwright');
(async () => { const b = await chromium.launch({ channel: 'chrome' }); const p = await b.newPage(); const bad = new Set();
 p.on('response', r => { if (r.status() >= 400) bad.add(new URL(r.url()).pathname); });
 const out = {};
 for (const r of ['/', '/about', '/contact', '/employers', '/candidates', '/insights']) {
  await p.goto('https://pioneerconsultingllc.github.io' + r, { waitUntil: 'networkidle' });
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise(s => setTimeout(s, 80)); } });
  const t = await p.innerText('body');
  out[r] = { links: await p.$$eval('a[href]', a => [...new Set(a.map(x => x.href).filter(h => !h.includes('pioneerconsultingllc.github.io')))]),
   quotes: (t.match(/“[^”]{20,120}/g) || []).slice(0, 3), names: (t.match(/[A-Z][a-z]+ [A-Z][a-z]+\n(?:Founder|Head|Director|Managing|Senior|HR|Partner|VP|Chief)[^\n]*/g) || []).slice(0, 8),
   stats: (t.match(/\d[\d,+%]*\+?\s*(placements|clients|years|candidates|retention|days)[^\n]{0,30}/gi) || []).slice(0, 6),
   legal: /privacy|terms/i.test(t) };
 }
 console.log(JSON.stringify(out, null, 1)); console.log('broken files:', [...bad].length, [...bad].slice(0,5)); await b.close(); })();
